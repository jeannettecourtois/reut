<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Auth Routes
|--------------------------------------------------------------------------
|
| Routes liées à l'authentification OAuth : login, callback et logout.
|
*/

Route::prefix('auth')->name('auth.')->group(function () {
    Route::get('/login', [AuthController::class, 'login'])->name('login');
    Route::get('/callback', [AuthController::class, 'callback'])->name('callback');

    // Route protégée, accessible uniquement si l'utilisateur est connecté
    Route::middleware('auth')->get('/logout', [AuthController::class, 'logout'])->name('logout');
});

// Fallback optionnel pour rediriger vers /auth/login si /login est utilisé
Route::get('/login', fn () => redirect()->route('auth.login'))->name('login');


