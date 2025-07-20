<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Association;
use App\Models\Room;
use App\Models\Student;

class Reservation extends Model
{
    //List of culumns 
    protected $fillable = ['date', 'start_time', 'end_time', 'recurrence', 'status', 'open_to_others', 'student_id', 'room_id', 'association_id', 'description'];

    //1. A reservation belongs to one association

    public function association(){
        return $this->belongsTo(Association::class);
    }

    //2. A reservation belongs to a room 

    public function room(){
        return $this->belongsTo(Room::class);
    }

    //3. A reservation belongs to a student 

    public function student(){
        return $this->belongsTo(Student::class);
    }
}
