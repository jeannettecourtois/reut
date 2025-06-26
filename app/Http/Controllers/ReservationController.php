<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;

class ReservationController extends Controller
{
    // getting all the reservations json format
    public function index() {
        $reservations = Reservation::all();
        return response()->json($reservations);
    }

    public function store(Request $request) {
        $reservation = Reservation::create([
            'date' => $request->date,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
        ]);

        return response()->json($reservation, 201);
    }
}



