
from django.db import models
from django.contrib.auth.models import User


class UseProfile(models.Model):

    class Gender(models.TextChoices):
        MALE = 'Male', 'Male'
        FEMALE = 'Female', 'Female'
        OTHER = 'Other', 'Other'

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    gender = models.CharField(
        max_length=10,
        choices=Gender.choices,
        blank=True,
        default=''
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
        default=''
    )

    address = models.TextField(
        blank=True,
        default=''
    )

    city = models.CharField(
        max_length=100,
        blank=True,
        default=''
    )

    district = models.CharField(
        max_length=100,
        blank=True,
        default=''
    )

    state = models.CharField(
        max_length=100,
        blank=True,
        default=''
    )

    country = models.CharField(
        max_length=100,
        blank=True,
        default=''
    )

    def __str__(self):
        return self.user.username
