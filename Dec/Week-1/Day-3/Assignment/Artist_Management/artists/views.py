
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from decimal import Decimal, InvalidOperation

from .models import Artist
from .serializers import ArtistSerializer


# POST API - Register Artist
@api_view(['POST'])
def register_artist(request):

    serializer = ArtistSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message": "Artist registered successfully",
            "data": serializer.data
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# GET API - Search, Filter, Sort and Pagination
@api_view(['GET'])
def get_artists(request):

    artists = Artist.objects.all().order_by('id')

    # 1. SEARCH
    search = request.GET.get('search')

    if search:
        from django.db.models import Q

        artists = artists.filter(
            Q(artist_name__icontains=search) |
            Q(email__icontains=search) |
            Q(category__icontains=search)
        )

    # 2. CATEGORY FILTER
    category = request.GET.get('category')

    if category:
        artists = artists.filter(category__iexact=category)

    # 3. AVAILABILITY FILTER
    availability = request.GET.get('is_available')

    if availability is not None:

        if availability.lower() == 'true':
            artists = artists.filter(is_available=True)

        elif availability.lower() == 'false':
            artists = artists.filter(is_available=False)

        else:
            return Response(
                {"error": "Enter true or false"},
                status=status.HTTP_400_BAD_REQUEST
            )

    # 4. HOURLY RATE FILTER
    min_rate = request.GET.get('min_rate')
    max_rate = request.GET.get('max_rate')

    try:
        if min_rate is not None:
            min_value = Decimal(min_rate)

            if not min_value.is_finite() or min_value < 0:
                raise ValueError

            artists = artists.filter(hourly_rate__gte=min_value)

        if max_rate is not None:
            max_value = Decimal(max_rate)

            if not max_value.is_finite() or max_value < 0:
                raise ValueError

            artists = artists.filter(hourly_rate__lte=max_value)

        if min_rate is not None and max_rate is not None:
            if min_value > max_value:
                return Response(
                    {"error": "Minimum rate cannot exceed maximum rate"},
                    status=status.HTTP_400_BAD_REQUEST
                )

    except (ValueError, InvalidOperation):
        return Response(
            {"error": "Enter valid hourly rates"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # 5. SORTING
    ordering = request.GET.get('ordering')

    allowed_fields = [
        'artist_name', '-artist_name',
        'hourly_rate', '-hourly_rate',
        'experience', '-experience',
        'rating', '-rating'
    ]

    if ordering:
        if ordering not in allowed_fields:
            return Response(
                {"error": "Invalid sorting field"},
                status=status.HTTP_400_BAD_REQUEST
            )

        artists = artists.order_by(ordering)

    # 6. PAGINATION
    try:
        page = int(request.GET.get('page', 1))
        page_size = int(request.GET.get('page_size', 10))

        if page < 1 or page_size < 1:
            raise ValueError

        if page_size > 100:
            return Response(
                {"error": "Maximum page size is 100"},
                status=status.HTTP_400_BAD_REQUEST
            )

    except ValueError:
        return Response(
            {"error": "Page and page_size must be positive integers"},
            status=status.HTTP_400_BAD_REQUEST
        )

    total_records = artists.count()

    total_pages = (total_records + page_size - 1) // page_size

    start = (page - 1) * page_size
    end = start + page_size

    paginated_artists = artists[start:end]

    serializer = ArtistSerializer(
        paginated_artists,
        many=True
    )

    return Response({
        "total_records": total_records,
        "total_pages": total_pages,
        "current_page": page,
        "page_size": page_size,
        "next_page": page + 1 if page < total_pages else None,
        "previous_page": page - 1 if page > 1 else None,
        "data": serializer.data
    }, status=status.HTTP_200_OK)


@api_view(['PUT'])
def edit_artist(request, id):

    try:
        # Find artist using ID
        artist = Artist.objects.get(id=id)

        # Update artist details
        serializer = ArtistSerializer(
            artist,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Artist updated successfully",
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        return Response({
            "message": "Validation failed",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    except Artist.DoesNotExist:
        return Response({
            "message": "Artist not found"
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
def delete_artist(request, id):

    try:
        # Find artist using ID
        artist = Artist.objects.get(id=id)

        # Delete artist
        artist.delete()

        return Response({
            "message": "Artist deleted successfully",
            "data": {
                "id": id
            }
        }, status=status.HTTP_200_OK)

    except Artist.DoesNotExist:
        return Response({
            "message": "Artist not found"
        }, status=status.HTTP_404_NOT_FOUND)
