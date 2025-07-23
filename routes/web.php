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
})->name('home'); //After authentification, we are redirected to this page

Route::get('/privacy-policies', function() {
    return Inertia::render('PageConfidentiality');
});

Route::get('/reservations', function() {
    return Inertia::render('Reservations');
});

Route::get('/legal-notice', function() {
    return Inertia::render('LegalPage');
});

Route::get('/sitemap', function() {
    return Inertia::render('MapPage');
});

Route::get('/admin', function() {
    return Inertia::render('AdministratorPage');
});


//seeders
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{roomId}', [RoomController::class, 'show']);
 

require __DIR__ . '/auth.php';
