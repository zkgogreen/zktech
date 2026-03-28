from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StaticPageViewSet

router = DefaultRouter()
router.register(r'static-pages', StaticPageViewSet, basename='staticpage')

urlpatterns = [
    path('', include(router.urls)),
]
