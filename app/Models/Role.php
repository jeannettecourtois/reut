<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Student;

class Role extends Model
{
    //List of columns 
    protected $fillable = ['name'];

    public function students(){
        return $this->hasMany(Student::class);
    }
    public $timestamps = false;
    
}
