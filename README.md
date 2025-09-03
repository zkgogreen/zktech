# Startup Jasa Coding Platform

Platform untuk menghubungkan client dengan developer profesional berpengalaman 5+ tahun.

## Strategi Bisnis
- Client membayar untuk 1 orang developer profesional
- Developer berpengalaman 5+ tahun yang lebih jago dari AI
- Kualitas tinggi dengan pengalaman nyata

## Tech Stack
- **Backend**: Django + Django REST Framework + JWT Authentication
- **Frontend**: Next.js + Tailwind CSS
- **Database**: SQLite (development) / PostgreSQL (production)

## Project Structure
```
portfolio/
├── backend/          # Django backend
├── frontend/         # Next.js frontend
└── README.md
```

## Setup Instructions

### Backend (Django)
```bash
cd backend
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

## API Response Format

### Success Response
```json
{
  "status": "success",
  "data": {
    // Application-specific data
  },
  "message": null
}
```

### Error Response
```json
{
  "status": "error",
  "data": null,
  "message": "Error message"
}
```

## Features
- User Authentication (Client & Developer)
- Project Management
- Developer Matching
- Payment Integration
- Real-time Communication
- Progress Tracking