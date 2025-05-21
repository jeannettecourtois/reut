<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Student;
use App\Models\Reservation;


class Association extends Model
{
    //List of columns 
    protected $fillable = ['name']; 

    //1. An association has many students : many to many

    public function students(){
        return $this->belongsToMany(Student::class, 'associations_students');
    }

    //2. An association can have many reservations

    public function reservations(){
        return $this->hasMany(Reservation::class);
    }

}
