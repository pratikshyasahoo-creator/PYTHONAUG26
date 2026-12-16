from django.urls import path

from . import views

urlpatterns = [
    path('students/create', views.create_student),
    path('students/get', views.get_students),
]

