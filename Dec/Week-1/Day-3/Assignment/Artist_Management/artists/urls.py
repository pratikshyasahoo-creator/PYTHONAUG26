
from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_artist, name='register_artist'),

    path('list/', views.get_artists, name='get_artists'),
]
