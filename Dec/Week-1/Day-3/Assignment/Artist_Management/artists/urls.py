
from django.urls import path
from . import views

urlpatterns = [

    # CREATE API
    path('artist/create/', views.register_artist, name='create_artist'),

    # GET API
    path('artist/get/', views.get_artists, name='get_artists'),

    # EDIT API
    path('artist/edit/<int:id>/', views.edit_artist, name='edit_artist'),

    # DELETE API
    path('artist/delete/<int:id>/', views.delete_artist, name='delete_artist'),

]
