<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Create or update a student based on OAuth details
     *
     * @param array $userDetails
     * @param array|null $currentAssociations
     * @return Student
     */
    public function createOrUpdateStudent(array $userDetails, ?array $currentAssociations)
    {
        $student = Student::updateOrCreate(
            ['id' => $userDetails['uuid']], 
            [
                'id' => $userDetails['uuid'], 
                'name' => $userDetails['firstName'],
                'surname' => $userDetails['lastName'],
                'email' => $userDetails['email'],
                // 'role_id' => ... (optionnel si fourni via $currentAssociations)
            ]
        );

        return $student;
    }

    // Reste de tes méthodes :
    public function index()
    {
        return response()->json(Student::all());
    }

    public function store(Request $request)
    {
        $student = Student::create($request->only(['name', 'surname', 'email']));
        return response()->json($student);
    }
}
