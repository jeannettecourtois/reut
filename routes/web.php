<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RoomController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render("Home");
    return view('welcome');
});

Route::get('/home', function () {
    return Inertia::render("Home");
    return view('welcome');
});

Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{roomId}', [RoomController::class, 'show']);
 
