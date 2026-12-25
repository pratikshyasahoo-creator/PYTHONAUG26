from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class UseProfile(models.Model):

    class Gender(models.TextChoices):
        MALE='male'
        FEMALE='female'
        OTHER='other'
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'

    )

    address = models.CharField(max_length=225,null=True)
    gender =models.CharField(
        choices=Gender.choices,
        null=True
    )
    def __str__(self):
        return self.user.username