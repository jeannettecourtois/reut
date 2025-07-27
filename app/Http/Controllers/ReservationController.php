<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;

class ReservationController extends Controller
{
    // getting all the reservations json format
    public function index() {
        $reservations = Reservation::with('student')->get();
        return response()->json($reservations);
    }

    public function store(Request $request) {
        $reservation = Reservation::create([
            'date' => $request->date,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'student_id' => $request->student_id,
            'room_id' => $request->room_id,
            'recurrence' => $request->recurrence ?? 'none',
            'status' => $request->status ?? 'pending',
            'open_to_others' => $request->open_to_others ?? false,
            'association_id' => $request->association_id,
            'description' => $request->description ?? null,
            
        ]);

        return response()->json($reservation, 201);
    }
    public function destroy($id)
    {
        $reservation = Reservation::findorFail($id);
        $reservation->delete();
        return response()->json(['message' => 'Reservation deleted successfully']);
    }
    public function update(Request $request, $id)
    {
        $reservation = Reservation::findOrFail($id);
        $reservation->update($request->all());
        return response()->json($reservation);
    }
}



