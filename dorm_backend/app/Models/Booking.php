<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Booking extends Model
{
     use HasFactory;

    protected $fillable = ['student_id','room_id','move_in_date','status'];

    public function student(){
        return $this->belongsTo(Student::class);
    }

    public function room(){
        return $this->belongsTo(Room::class);
    }
}
