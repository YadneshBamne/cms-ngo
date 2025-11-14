from django.contrib import admin
from .models import User, Project, Blog, Donation, Volunteer, Media, ContactMessage

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'is_volunteer', 'created_at']
    list_filter = ['is_volunteer', 'created_at']
    search_fields = ['username', 'email']

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'status', 'location', 'beneficiaries', 'start_date']
    list_filter = ['category', 'status', 'created_at']
    search_fields = ['title', 'location']

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'published', 'created_at']
    list_filter = ['published', 'created_at']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}

@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ['donor_name', 'amount', 'payment_status', 'payment_type', 'created_at']
    list_filter = ['payment_status', 'payment_type', 'created_at']
    search_fields = ['donor_name', 'donor_email', 'transaction_id']

@admin.register(Volunteer)
class VolunteerAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'email', 'phone', 'approved', 'created_at']
    list_filter = ['approved', 'created_at']
    search_fields = ['full_name', 'email']

@admin.register(Media)
class MediaAdmin(admin.ModelAdmin):
    list_display = ['title', 'media_type', 'project', 'created_at']
    list_filter = ['media_type', 'created_at']
    search_fields = ['title', 'description']

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'message_type', 'read', 'created_at']
    list_filter = ['message_type', 'read', 'created_at']
    search_fields = ['name', 'email', 'message']
