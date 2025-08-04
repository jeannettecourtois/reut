<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\AdminRequestController;

Route::post('/students', [StudentController::class, 'store']);
Route::get('/students', [StudentController::class, 'index']);
Route::patch('/students/{id}/dark_theme', [StudentController::class, 'updateDarkThemePreference']);
Route::get('/test', function () {
    return response()->json(['ok' => true]);
});

use App\Http\Controllers\RoleController;
use App\Http\Controllers\AssociationController;

Route::get('/roles', [RoleController::class, 'index']);
Route::post('/roles', [RoleController::class, 'store']);

Route::get('/associations', [AssociationController::class, 'index']);
Route::post('/associations', [AssociationController::class, 'store']);



Route::get('/reservations', [ReservationController::class, 'index']);
Route::post('/reservations', [ReservationController::class, 'store']);
Route::delete('/reservations/{id}', [ReservationController::class, 'destroy']); // Delete reservation
Route::patch('/reservations/{id}', [ReservationController::class, 'update']);

Route::get('/admin-requests', [AdminRequestController::class, 'index']);
Route::post('/admin-requests', [AdminRequestController::class, 'store']);
Route::patch('/admin-requests/{id}', [AdminRequestController::class, 'update']);

Route::get('/rooms', [RoomController::class, 'index']);
Route::post('/rooms', [RoomController::class, 'store']);
Route::delete('/rooms/{id}', [RoomController::class, 'destroy']); //Do not forget to add further requests for axios using
// Dans routes/api.php
Route::patch('/rooms/{id}', [RoomController::class, 'update']); // Update room availability

