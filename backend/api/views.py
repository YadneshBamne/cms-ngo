from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Project, Blog, Donation, Volunteer, Media, ContactMessage
from .serializers import (
    ProjectSerializer, BlogSerializer, DonationSerializer,
    VolunteerSerializer, MediaSerializer, ContactMessageSerializer
)

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]

class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.filter(published=True)
    serializer_class = BlogSerializer
    permission_classes = [AllowAny]

class DonationViewSet(viewsets.ModelViewSet):
    queryset = Donation.objects.all()
    serializer_class = DonationSerializer
    permission_classes = [AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Process payment
        payment_method = request.data.get('payment_method')
        amount = request.data.get('amount')
        
        if payment_method == 'stripe':
            payment_result = process_stripe_payment(request.data)
        elif payment_method == 'razorpay':
            payment_result = process_razorpay_payment(request.data)
        else:
            return Response(
                {'error': 'Invalid payment method'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if payment_result.get('success'):
            donation = serializer.save(
                payment_status='completed',
                transaction_id=payment_result.get('transaction_id')
            )
            return Response(
                DonationSerializer(donation).data,
                status=status.HTTP_201_CREATED
            )
        else:
            return Response(
                {'error': payment_result.get('error')},
                status=status.HTTP_400_BAD_REQUEST
            )

class VolunteerViewSet(viewsets.ModelViewSet):
    queryset = Volunteer.objects.all()
    serializer_class = VolunteerSerializer
    permission_classes = [AllowAny]

class MediaViewSet(viewsets.ModelViewSet):
    queryset = Media.objects.all()
    serializer_class = MediaSerializer
    permission_classes = [AllowAny]

class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

@api_view(['GET'])
@permission_classes([AllowAny])
def get_statistics(request):
    stats = {
        'total_projects': Project.objects.count(),
        'completed_projects': Project.objects.filter(status='completed').count(),
        'total_beneficiaries': sum(p.beneficiaries for p in Project.objects.all()),
        'total_volunteers': Volunteer.objects.filter(approved=True).count(),
        'total_donations': Donation.objects.filter(payment_status='completed').count(),
        'total_donation_amount': sum(d.amount for d in Donation.objects.filter(payment_status='completed')),
    }
    return Response(stats)
