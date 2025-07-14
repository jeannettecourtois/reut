<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RoomController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render("Home");
});


Route::get('/calendar', function () {
    return Inertia::render('CalendarPage');
});

Route::get('/home', function() {
    return Inertia::render('HomeReserve');
})->name('home');

Route::get('/privacy-policies', function() {
    return Inertia::render('PageConfidentiality');
});


//seeders
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{roomId}', [RoomController::class, 'show']);
 

require __DIR__ . '/auth.php';
