<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Room;

class RoomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $reservations = [
            ['id' => 1, 'name' => 'Meeting 1', 'type' => 'MDE', 'description' => 'BF Salle 202', 'available_day' => 'Monday', 'available_from' => '08:00:00', 'available_to' => '22:00:00'],
            ['id' => 2, 'name' => 'Music Room 1', 'type' => 'music', 'description' => ' BF Salle de musique étage 2', 'available_day' => 'Tuesday', 'available_from' => '08:00:00', 'available_to' => '22:00:00'],
            ['id' => 3, 'name' => 'Dance Room 2', 'type' => 'danse', 'description' => 'BF Salle de danse étage 2', 'available_day' => 'Wednesday', 'available_from' => '08:00:00', 'available_to' => '22:00:00'],
            ['id' => 4, 'name' => 'Art Room', 'type' => 'art', 'description' => ' BF Salle d\'art', 'available_day' => 'Thursday', 'available_from' => '08:00:00', 'available_to' => '22:00:00'],
        ];
        Room::insert($reservations);
    }
}
