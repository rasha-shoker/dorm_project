<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Student extends Model
{
    use HasFactory;

    protected $fillable = ['id','student_number'];

    public $incrementing = false;
    protected $primaryKey = 'id';

    public function user(){
        return $this->belongsTo(User::class, 'id');
    }

    public function bookings(){
        return $this->hasMany(Booking::class);
    }
}
