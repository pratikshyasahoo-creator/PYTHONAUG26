
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework.decorators import (
    api_view,
    permission_classes
)

from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status

from rest_framework.authtoken.models import Token

from .serializers import RegisterSerializer, UserProfileSerializer
from .models import UseProfile


# REGISTER API
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():

        user = serializer.save()

        # Create user profile
        UseProfile.objects.create(user=user)

        # Generate authentication token
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'status': True,
            'message': 'User registered successfully',
            'token': token.key,
            'username': user.username,
            'email': user.email,
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# LOGIN API
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({
            'status': False,
            'message': 'Username and password are required.'
        }, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(
        username=username,
        password=password
    )

    if user is None:
        return Response({
            'status': False,
            'message': 'Invalid username or password.'
        }, status=status.HTTP_400_BAD_REQUEST)

    token, created = Token.objects.get_or_create(user=user)

    return Response({
        'status': True,
        'message': 'Login Successful',
        'token': token.key,
        'username': user.username,
        'email': user.email,
    }, status=status.HTTP_200_OK)


# PROFILE API

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):

    user = request.user
    profile = user.profile

    return Response({
        'status': True,
        'message': 'Profile retrieved successfully',

        'id': user.id,
        'username': user.username,
        'email': user.email,

        'gender': profile.gender,
        'phone': profile.phone,
        'address': profile.address,
        'city': profile.city,
        'district': profile.district,
        'state': profile.state,
        'country': profile.country,

    }, status=200)



# LOGOUT API
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):

    request.user.auth_token.delete()

    return Response({
        'status': True,
        'message': 'Logout Successful',
    }, status=status.HTTP_200_OK)


# UPDATE USER PROFILE API

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_user_profile(request, user_id):

    if request.user.id != user_id:
        return Response({
            'status': False,
            'message': 'You are not allowed to edit this profile.'
        }, status=403)

    try:
        profile = request.user.profile

    except UseProfile.DoesNotExist:
        return Response({
            'status': False,
            'message': 'User profile not found.'
        }, status=404)

    serializer = UserProfileSerializer(
        profile,
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()

        return Response({
            'status': True,
            'message': 'Profile updated successfully.',
            'profile': serializer.data
        }, status=200)

    return Response(
        serializer.errors,
        status=400
    )
