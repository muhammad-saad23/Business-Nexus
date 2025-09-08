<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class documents extends Model
{

    use HasFactory;

    protected $table = "document";      
    protected $primaryKey = "id";

    protected $fillable = [
        'file_name',
        'mime_type',
        'size',
        'path',
    ];
}


