import stripe
import razorpay
from django.conf import settings

stripe.api_key = settings.STRIPE_SECRET_KEY

def process_stripe_payment(data):
    try:
        amount = int(float(data.get('amount')) * 100)  # Convert to cents
        
        payment_intent = stripe.PaymentIntent.create(
            amount=amount,
            currency='usd',
            payment_method=data.get('payment_method_id'),
            confirm=True,
            automatic_payment_methods={'enabled': True, 'allow_redirects': 'never'}
        )
        
        return {
            'success': True,
            'transaction_id': payment_intent.id
        }
    except stripe.error.StripeError as e:
        return {
            'success': False,
            'error': str(e)
        }

def process_razorpay_payment(data):
    try:
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        
        amount = int(float(data.get('amount')) * 100)  # Convert to paise
        
        payment = client.order.create({
            'amount': amount,
            'currency': 'INR',
            'payment_capture': 1
        })
        
        return {
            'success': True,
            'transaction_id': payment['id']
        }
    except razorpay.errors.RazorpayError as e:
        return {
            'success': False,
            'error': str(e)
        }
