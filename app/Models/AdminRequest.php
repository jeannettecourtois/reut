<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdminRequest extends Model
{
    //list of columns 
    protected $fillable = [
        'status_requested', 
        'decision', 
        'student_id', 
        'association_id', 
        'note'
    ];

    //Relations 
    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id');
    }

    public function association()
    {
        return $this->belongsTo(Association::class, 'association_id');
    }
    
}
