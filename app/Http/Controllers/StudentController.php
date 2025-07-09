<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
class StudentController extends Controller
{
    //getting all the students (GET)
    public function index(){
        $students = Student::all();
        return response()->json($students);

    }
    // POST
    public function store(Request $request){
        $student = new Student();
        $student->name = $request->name; 
        $student->surname = $request->surname; 
        $student->save();
        return response()->json($student);
    }

}
