<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Role;
use App\Models\Association;
use App\Models\Reservation;

class Student extends Model
{
    //List of columns 
    protected $fillable = ['name', 'surname', 'role_id'];

    //Relations 
    //1. A student has an unique role
    public function role(){
        return $this->belongsTo(Role::class);
    }

    //2. A student can make multiple reservations

    public function reservations(){
        return $this->hasMany(Reservation::class);
    }

    //3. A student belongs to an association 

    public function associations(){
        return $this->belongsToMany(Association::class);
    }

}
