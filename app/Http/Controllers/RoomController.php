<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Room;

class RoomController extends Controller
{
    // getting all the rooms 
    public function index() {
        $rooms = Room::all();
        return response()->json($rooms);
    }

    public function show($roomId){
        error_log("Coucou");
        error_log($roomId);
        $rooms = Room::where('id', $roomId)->first();
        error_log(json_encode($rooms));

        return response()->json($rooms);
    }
    public function destroy($id)
    {
        $room = Room::findorFail($id);
        $room->delete();
        return response()->json(['message' => 'Room deleted successfully']);
    }

    public function update(Request $request, $id)
{
    $room = Room::findOrFail($id);

    if ($request->has('is_available')) {
        $room->is_available = $request->input('is_available');
    }

    $room->save();

    return response()->json(['message' => 'Room availability updated']);
}
    
}