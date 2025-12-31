<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AudioJob extends Model
{
    protected $fillable = [
        'type',
        'input_name',
        'output_path',
        'meta',
    ];

    protected $casts = [
        'meta' => 'array',
    ];
}
