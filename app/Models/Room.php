<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Reservation;

class Room extends Model
{
    use HasFactory;
    //List of columns 
    protected $fillable = ['name', 'type', 'description', 'available_day', 'available_from', 'available_to', 'is_available'];

    //Relations 

    //1. A room has many reservations 
    
    public function reservations(){
        return $this->hasMany(Reservation::class);
    }
}
