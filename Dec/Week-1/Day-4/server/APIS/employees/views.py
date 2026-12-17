from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import EmployeeSerializer
from .models import Employee

@api_view(['POST'])
def create_employee(request):

    serializer = EmployeeSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message": "Employee created successfully",
            "data": serializer.data
        })

    return Response(serializer.errors, status=400)

# Get all employees
@api_view(['GET'])
def get_employees(request):
    res = Employee.objects.all()
    final_res = EmployeeSerializer(res, many=True)
    
    return Response(final_res.data)
