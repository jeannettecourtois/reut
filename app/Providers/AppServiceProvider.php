<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia; //Sharing with my React pages
use Illuminate\Support\Facades\Auth;


class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        /**Sharing global data */
         Inertia::share([
            //Variable shared with all the react Pages
            'auth' => function () {
                $user = Auth::user();
                error_log(`Error: `. Auth::user());
                return $user ? [
                    'name' => $user->name,
                    'surname' => $user->surname,
                    'email' => $user->email,
                    'id' => $user->id,
                    'status'=> $user->status,
                    'dark_theme'=>$user->dark_theme,
                ] : null;
            },
        ]);
    }

}
