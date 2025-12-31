# Voice MVP PRO (Laravel + React + Python FastAPI)

A more professional-looking Web MVP:
- Clean UI (Tailwind) + pages + reusable components
- Upload/convert + TTS
- Simple "Voice Presets" list from backend (`/api/voices`)
- Basic "History" endpoint stub for future expansion

## Run (Docker)

### 1) Initialize Laravel once (inside `backend/`)
```bash
cd backend
composer create-project laravel/laravel .
cp .env.example .env
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
```

Copy/overwrite patch files from this zip into your Laravel project (same paths):
- `routes/api.php`
- `app/Http/Controllers/VoiceController.php`
- `config/cors.php`

Optional (for History DB): copy these and then run migrations:
- `app/Models/AudioJob.php`
- `database/migrations/*create_audio_jobs_table*.php`

Then:
```bash
php artisan storage:link
php artisan migrate
```

### 2) Start
From repo root:
```bash
docker compose up --build
```

Open:
- UI: http://localhost:5173
- API: http://localhost:8000/api/health
- AI: http://localhost:8001/health

## Notes
- Convert is a pitch-shift MVP effect using FFmpeg (not real AI cloning).
- This structure is production-friendly: Laravel = control plane, Python = inference service, React = UI.
