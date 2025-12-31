FROM php:8.3-cli

RUN apt-get update && apt-get install -y --no-install-recommends     git unzip libzip-dev   && docker-php-ext-install zip   && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

EXPOSE 8000

CMD sh -lc "  if [ ! -f artisan ]; then     echo 'Laravel is not initialized in ./backend yet.';     echo 'Run inside backend: composer create-project laravel/laravel .';     sleep 3600;   fi &&   composer install &&   php -r \"file_exists('database/database.sqlite') || touch('database/database.sqlite');\" &&   php artisan key:generate --force || true &&   php artisan storage:link || true &&   php artisan serve --host=0.0.0.0 --port=8000 "
