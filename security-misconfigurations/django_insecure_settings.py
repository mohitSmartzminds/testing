# RG-MIS-002: Django-style production settings with DEBUG=True, wildcard ALLOWED_HOSTS, and weak session flags
DEBUG = True
ALLOWED_HOSTS = ["*"]

SESSION_COOKIE_SECURE = False
SESSION_COOKIE_HTTPONLY = False
CSRF_COOKIE_SECURE = False
SECURE_SSL_REDIRECT = False

# RG-MIS-003: Hardcoded SECRET_KEY in application settings
SECRET_KEY = "django-insecure-synthetic-lab-secret-key-not-real-001122"
