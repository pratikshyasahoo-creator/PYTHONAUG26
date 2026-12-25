
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UseProfile


# Registration Serializer
class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        return user


# User Profile Serializer
class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = UseProfile

        fields = [
            'gender',
            'phone',
            'address',
            'city',
            'district',
            'state',
            'country'
        ]
