<?php

/*Not Useful*/

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\AssoMember;
use App\Models\Semester;
// use App\Enums\Role as RoleEnum;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    /**
     * Create or update a user in the database
     *
     * @param $userDetails
     * @param $currentAssociations
     * @return User
     */
    public function createOrUpdateUser($userDetails, $currentAssociations)
    {
        // $role = RoleEnum::USER->value;

        // $userRoles = json_decode(file_get_contents(storage_path(config('filesystems.storage_path.user_roles'))), true);

         if ($currentAssociations != null) {
             foreach ($currentAssociations as $association) {
        //             if ($association['login'] === $userRole['association'] && $association['user_role']['type'] === $userRole['role']) {
        //                 $role = RoleEnum::ADMINISTRATOR->value;
        //                 break 2;
          error_log(json_encode_unicode($association));
          error_log('\n');
          error_log($association['login']);
          error_log($association['user_role']['type']);
        error_log('\n');
                     
                }
             }
         

        $user = User::updateOrCreate(
            ['id' => $userDetails['uuid']],
            [
                'id' => $userDetails['uuid'],
                'firstname' => $userDetails['firstName'],
                'lastname' => $userDetails['lastName'],
                'email' => $userDetails['email'],
                // 'role' => $role,
            ]
        );

        return $user;
    }

    /**
     * Update the dark theme preference of the authenticated user
     *
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function updateDarkThemePreference(Request $request)
    {
        // Retrieve the dark theme preference from the request
        $jsonData = $request->json()->all();
        $darkTheme = $jsonData['darkTheme'];

        // Find the user by ID
        $user = User::find(Auth::user()->id);
        $user->dark_theme = $darkTheme;
        $user->save();

        return response('', 200);
    }

    /**
     * Update language preference of the authenticated user
     *
     * @param $language
     */
    public static function updateLanguagePreference($language)
    {
        // Find the user by ID
        $user = User::find(Auth::user()->id);
        $user->language = $language;
        $user->save();

        return response('', 200);
    }

    /**
     * Retrieve a user by ID or email.
     *
     * @param string $identifier
     * @return \App\Models\User|null
     */
    private static function getUserByIdentifier($identifier)
    {
        if (filter_var($identifier, FILTER_VALIDATE_EMAIL)) {
            return User::where('email', $identifier)->first();
        }

        return User::where('id', $identifier)->first();
    }

    /**
     * returns all the roles of a user in all assos
     * @param string $identifier
     * @return \Illuminate\Http\JsonResponse
     */
    public static function getAllUserAssos($identifier)
    {
        $user = self::getUserByIdentifier($identifier);
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $roles = AssoMember::with(['role', 'semester', 'asso.type', 'asso.parent'])
            ->where('user_id', $user->id)
            ->get();
        
        $groupedBySemester = $roles->groupBy('semester_id')->map(function ($members) {
            $semester = $members->first()->semester;

            return [
                'semester' => [
                    'id' => $semester->id,
                    'year' => $semester->year,
                    'season' => [
                        'id' => $semester->season_id,
                        'code' => $semester->season->code,
                    ],
                    'begin_at' => $semester->begin_at,
                    'end_at' => $semester->end_at,
                    'assos' => $members->groupBy('asso_id')->map(function ($members) {
                        $asso = $members->first()->asso;

                        return [
                            'id' => $asso->id,
                            'name' => $asso->name,
                            'type' => [
                                'id' => $asso->type->id,
                                'name' => $asso->type->name,
                            ],
                            'parent' => $asso->parent_id,
                            'login' => $asso->login,
                            'shortname' => $asso->shortname,
                            'name' => $asso->name,
                            'image' => $asso->image,
                            'description' => $asso->description,
                            'in_cemetery_at' => $asso->in_cemetery_at,
                            'deleted_at' => $asso->deleted_at,
                            'user_roles' => $members->map(function ($member) {
                                return [
                                    'id' => $member->role->id,
                                    'name' => $member->role->name,
                                    'description' => $member->role->description,
                                ];
                            }),
                        ];
                    })->values(),
                ],
            ];
        })->values();
        
        if ($groupedBySemester->isEmpty()) {
            return response()->json(['error' => 'No roles found for this user'], 404);
        }

        return response()->json($groupedBySemester, 200);
    }

    /**
     * Returns all the roles of a user in all assos for the current semester
     * @param string $identifier
     * @return \Illuminate\Http\JsonResponse
     */
    public static function getAllUserAssosForCurrentSemester($identifier)
    {
        $user = self::getUserByIdentifier($identifier);
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $currentSemester = Semester::current();

        $roles = AssoMember::with(['role', 'semester', 'asso.type', 'asso.parent'])
            ->where('user_id', $user->id)
            ->where('semester_id', $currentSemester->id)
            ->get();

        $groupedByAssos = $roles->groupBy('asso_id')->map(function ($members) use ($currentSemester) {
            $asso = $members->first()->asso;

            return [
                'id' => $asso->id,
                'name' => $asso->name,
                'type' => [
                    'id' => $asso->type->id,
                    'name' => $asso->type->name,
                ],
                'parent' => $asso->parent_id,
                'login' => $asso->login,
                'shortname' => $asso->shortname,
                'image' => $asso->image,
                'description' => $asso->description,
                'in_cemetery_at' => $asso->in_cemetery_at,
                'deleted_at' => $asso->deleted_at,
                'user_roles' => $members->map(function ($member) {
                    return [
                        'id' => $member->role->id,
                        'name' => $member->role->name,
                        'description' => $member->role->description,
                    ];
                }),
            ];
        })->values();

        if ($groupedByAssos->isEmpty()) {
            return response()->json(['error' => 'No roles found for this user in the current semester'], 404);
        }

        return response()->json($groupedByAssos, 200);
    }
}
