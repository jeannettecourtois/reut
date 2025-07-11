<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;


class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
         Inertia::share([
            'auth' => function () {
                $user = Auth::user();
                return $user ? [
                    'name' => $user->name,
                    'email' => $user->email,
                    'id' => $user->id,
                ] : null;
            },
        ]);
    }

}
