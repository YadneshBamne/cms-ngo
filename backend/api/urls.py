from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ProjectViewSet, BlogViewSet, DonationViewSet,
    VolunteerViewSet, MediaViewSet, ContactMessageViewSet,
    get_statistics
)
from .auth import register, login, logout

router = DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'blog', BlogViewSet)
router.register(r'donations', DonationViewSet)
router.register(r'volunteers', VolunteerViewSet)
router.register(r'media', MediaViewSet)
router.register(r'contact', ContactMessageViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', register, name='register'),
    path('auth/login/', login, name='login'),
    path('auth/logout/', logout, name='logout'),
    path('statistics/', get_statistics, name='statistics'),
]
