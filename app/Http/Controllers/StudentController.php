<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use App\Models\Association;
use Illuminate\Support\Facades\Auth;

class StudentController extends Controller
{
    /**
     * Create or update a student based on OAuth details.
     *
     * @param array|null $userDetails
     * @param array|null $currentAssociations
     * @return Student
     */
    public function createOrUpdateUser($userDetails, $currentAssociations)
    {
        //$status = 'NON_MEMBER';
        $roleId = null;

        
        if ($currentAssociations != null) {
            foreach ($currentAssociations as $association) {
                error_log(json_encode($association));
                error_log("\n");
                error_log($association['login']);
                error_log("\n");
                error_log($association['user_role']['type']);
                error_log("\n");
            }
        }

        $student = Student::updateOrCreate(
            ['id' => $userDetails['uuid']],
            [
                'id' => $userDetails['uuid'],
                'surname' => $userDetails['firstName'], // surname == prénom
                'name' => $userDetails['lastName'],     // name == nom de famille
                'email' => $userDetails['email'],
                //'status' => $status, 
                'role_id' => $roleId,
            ]
        );

        return $student;
    }

    /**
     * Update the dark theme preference of the authenticated user.
     *
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function updateDarkThemePreference(Request $request, $id)
    {
        // $jsonData = $request->json()->all();
        $darkTheme = $request->input('dark_theme');

        //$user = Student::find(Auth::user()->id);
        $user = Student::findOrFail($id);
        $user->dark_theme = $darkTheme;
        $user->save();

        return response('', 200);
    }

    /**
     * Update language preference of the authenticated user.
     *
     * @param string $language
     * @return \Illuminate\Http\Response
     */
    public static function updateLanguagePreference($language)
    {
        $user = Student::find(Auth::user()->id);
        $user->language = $language;
        $user->save();

        return response('', 200);
    }

    /**
     * Retrieve a user by ID or email.
     *
     * @param string $identifier
     * @return \App\Models\Student|null
     */
    private static function getUserByIdentifier($identifier)
    {
        if (filter_var($identifier, FILTER_VALIDATE_EMAIL)) {
            return Student::where('email', $identifier)->first();
        }

        return Student::where('id', $identifier)->first();
    }
}



