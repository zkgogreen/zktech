from django.db import models

class StaticPage(models.Model):
    title = models.CharField(max_length=255, unique=True, help_text="e.g. Kebijakan & Privasi")
    slug = models.SlugField(max_length=255, unique=True, help_text="e.g. kebijakan-privasi")
    content = models.TextField(help_text="HTML or Markdown content for the static page")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
