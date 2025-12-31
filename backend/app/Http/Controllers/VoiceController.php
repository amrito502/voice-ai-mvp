<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
// Optional history (if you copy the model+migration):
// use App\Models\AudioJob;

class VoiceController extends Controller
{
    public function voices()
    {
        // Professional UX: a small curated preset list.
        // For now, each preset maps to pitch semitones.
        return response()->json([
            [
                'id' => 'neutral',
                'name' => 'Neutral',
                'description' => 'No pitch change (baseline).',
                'pitch' => 0
            ],
            [
                'id' => 'bright',
                'name' => 'Bright',
                'description' => 'Slightly higher pitch for a brighter tone.',
                'pitch' => 2
            ],
            [
                'id' => 'deep',
                'name' => 'Deep',
                'description' => 'Lower pitch for a deeper voice.',
                'pitch' => -3
            ],
            [
                'id' => 'cartoon',
                'name' => 'Cartoon',
                'description' => 'High pitch, playful effect.',
                'pitch' => 7
            ],
            [
                'id' => 'radio',
                'name' => 'Radio',
                'description' => 'Slightly deeper for a “radio” vibe.',
                'pitch' => -2
            ],
        ]);
    }

    public function convert(Request $request)
    {
        $request->validate([
            'audio' => 'required|file|max:20480', // 20MB
            'pitch' => 'nullable|numeric|min:-12|max:12',
        ]);

        $pitch = (float) ($request->input('pitch', 0));
        $file = $request->file('audio');

        $aiUrl = rtrim(env('AI_SERVICE_URL', 'http://ai-service:8001'), '/');

        $resp = Http::timeout(120)
            ->attach('file', file_get_contents($file->getRealPath()), $file->getClientOriginalName())
            ->asMultipart()
            ->post($aiUrl . '/convert', [
                'pitch_semitones' => $pitch,
            ]);

        if (!$resp->successful()) {
            return response()->json([
                'error' => 'AI service failed',
                'details' => $resp->body(),
            ], 502);
        }

        $name = Str::uuid()->toString() . '.wav';
        $path = 'outputs/' . $name;

        Storage::disk('public')->put($path, $resp->body());

        // Optional: store history
        // AudioJob::create([
        //     'type' => 'convert',
        //     'input_name' => $file->getClientOriginalName(),
        //     'output_path' => $path,
        //     'meta' => ['pitch' => $pitch],
        // ]);

        return response()->json([
            'ok' => true,
            'url' => asset('storage/' . $path),
        ]);
    }

    public function tts(Request $request)
    {
        $request->validate([
            'text' => 'required|string|min:1|max:1000',
        ]);

        $aiUrl = rtrim(env('AI_SERVICE_URL', 'http://ai-service:8001'), '/');

        $resp = Http::timeout(120)
            ->post($aiUrl . '/tts', [
                'text' => $request->input('text'),
            ]);

        if (!$resp->successful()) {
            return response()->json([
                'error' => 'AI service failed',
                'details' => $resp->body(),
            ], 502);
        }

        $name = Str::uuid()->toString() . '.wav';
        $path = 'outputs/' . $name;

        Storage::disk('public')->put($path, $resp->body());

        // Optional history
        // AudioJob::create([
        //     'type' => 'tts',
        //     'input_name' => null,
        //     'output_path' => $path,
        //     'meta' => ['text' => $request->input('text')],
        // ]);

        return response()->json([
            'ok' => true,
            'url' => asset('storage/' . $path),
        ]);
    }
}
