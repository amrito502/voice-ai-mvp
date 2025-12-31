# Backend (Laravel) - Patch

This folder contains patch files + Dockerfile.
Initialize Laravel here (one-time):

```bash
cd backend
composer create-project laravel/laravel .
cp .env.example .env
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
```

Copy/overwrite these files from this zip:
- routes/api.php
- app/Http/Controllers/VoiceController.php
- config/cors.php

Optional history DB:
- app/Models/AudioJob.php
- database/migrations/2026_01_01_000000_create_audio_jobs_table.php

Then:
```bash
php artisan storage:link
php artisan migrate
```
