<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audio_jobs', function (Blueprint $table) {
            $table->id();
            $table->string('type'); // convert | tts
            $table->string('input_name')->nullable();
            $table->string('output_path');
            $table->json('meta')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audio_jobs');
    }
};
