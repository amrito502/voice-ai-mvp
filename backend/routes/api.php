<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\VoiceController;

Route::get('/health', fn () => ['ok' => true]);

Route::get('/voices', [VoiceController::class, 'voices']);
Route::post('/convert', [VoiceController::class, 'convert']);
Route::post('/tts', [VoiceController::class, 'tts']);
