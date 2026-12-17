from django.db import models

class Employee(models.Model):
    
    class gender(models.TextChoices):
        MALE = 'Male'
        FEMALE = 'Female'
        OTHER = 'Other'
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    salary = models.FloatField()
    city = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, choices=gender.choices, default=gender.OTHER)

    def __str__(self):
        return self.name