<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class meeting extends Model
{
    use HasFactory;

    protected $table='meeting';
    protected $primaryKey='id';

    protected $fillable = [
        'user_id',
        'meeting_name',
        'meeting_date',
        'meeting_time',
        'status',
    ];

}
