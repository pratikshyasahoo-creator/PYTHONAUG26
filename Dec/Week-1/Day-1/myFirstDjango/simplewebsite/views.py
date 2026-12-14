from urllib import request

from django.shortcuts import render
from django.http import HttpResponse, JsonResponse

# Create your views here.
def home(request):
   # return HttpResponse("Hello, welcome to my first Django view!")
   
#    data = {
#       'name': 'My homepage',
#       'description': 'This is the content of my first Django view.'
#    }
#    return JsonResponse(data)

    #return render(request, 'home.html')

 def about (request):
    return render(request, 'about.html')