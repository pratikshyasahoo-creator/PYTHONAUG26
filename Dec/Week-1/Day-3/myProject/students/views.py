from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import StudentSerializer
from .models import Student

# Create your views here.
@api_view(['POST'])
def create_student(request):
    ser_res = StudentSerializer(data=request.data)
    
    if ser_res.is_valid():
        ser_res.save()
        return Response(ser_res.data)
    return Response(ser_res.errors, status=400)


# Get all students
@api_view(['GET'])
def get_students(request):
    res = Student.objects.all()
    final_res = StudentSerializer(res, many=True)
    
    return Response(final_res.data)
