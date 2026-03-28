from rest_framework import viewsets, permissions
from .models import StaticPage
from .serializers import StaticPageSerializer

class StaticPageViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows static pages to be viewed.
    Using ReadOnlyModelViewSet to only allow GET requests (list and retrieve).
    Create/Update/Delete should be done via Django Admin.
    """
    queryset = StaticPage.objects.filter(is_active=True).order_by('-updated_at')
    serializer_class = StaticPageSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'
