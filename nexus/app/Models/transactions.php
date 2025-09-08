<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class transactions extends Model
{
    use HasFactory;

    protected $table = 'transaction'; 
    protected $primaryKey = 'id'; 

    protected $fillable = [
    'user_id',
    'type', 
    'status', 
    'amount',
    'currency',
    'gateway', 
    'reference', 
    ];

    public function user()
    {
    return $this->belongsTo(User::class);
    }


    public function isCompleted(): bool
    {
    return $this->status === 'Completed';
    }


    public function isPending(): bool
    {
    return $this->status === 'Pending';
    }


    public function isFailed(): bool
    {
    return $this->status === 'Failed';
    }
}
