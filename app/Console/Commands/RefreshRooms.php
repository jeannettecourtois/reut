<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Room;

class RefreshRooms extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:refresh-rooms';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Insert rooms every Sunday at 00:00';

    /**
     * Execute the console command.
     */
    public function handle()
    {
         $reservations = [
            ['id' => 1, 'name' => 'Meeting 1', 'type' => 'MDE', 'description' => 'Salle de réunion 1 (1er étage)', 'available_day' => 'Monday', 'available_from' => '18:00:00', 'available_to' => '20:00:00'],
            ['id' => 2, 'name' => 'Meeting 1', 'type' => 'MDE', 'description' => 'Salle de réunion 1 (1er étage)', 'available_day' => 'Monday', 'available_from' => '20:00:00', 'available_to' => '22:00:00'],
            ['id' => 3, 'name' => 'Meeting 2', 'type' => 'MDE', 'description' => 'Salle de réunion 2 (2ème étage)', 'available_day' => 'Tuesday', 'available_from' => '18:00:00', 'available_to' => '20:00:00'],
            ['id' => 4, 'name' => 'Meeting 2', 'type' => 'MDE', 'description' => 'Salle de réunion 2 (2ème étage)', 'available_day' => 'Tuesday', 'available_from' => '20:00:00', 'available_to' => '22:00:00'],
            ['id' => 5, 'name' => 'Music Room 1', 'type' => 'music', 'description' => ' BF Salle de musique étage 2', 'available_day' => 'Tuesday', 'available_from' => '08:00:00', 'available_to' => '10:00:00'],
            ['id' => 6, 'name' => 'Dance Room 2', 'type' => 'danse', 'description' => 'BF Salle de danse étage 2', 'available_day' => 'Wednesday', 'available_from' => '08:00:00', 'available_to' => '10:00:00'],
            ['id' => 7, 'name' => 'Art Room', 'type' => 'art', 'description' => ' BF Salle d\'art', 'available_day' => 'Thursday', 'available_from' => '08:00:00', 'available_to' => '10:00:00'],
            ['id' => 8, 'name' => 'PAE Room', 'type' => 'PAE', 'description' => ' Salle de Réunion PAE', 'available_day' => 'Thursday', 'available_from' => '10:00:00', 'available_to' => '12:00:00'],
            ['id' => 9, 'name' => 'PVDC Room 1', 'type' => 'PVDC', 'description' => 'Salle de réunion PVDC (Réunion)', 'available_day' => 'Friday', 'available_from' => '08:00:00', 'available_to' => '10:00:00'],
            ['id' => 10, 'name' => 'PVDC Room 1', 'type' => 'PVDC', 'description' => 'Salle de réunion PVDC (Bureau)', 'available_day' => 'Friday', 'available_from' => '10:00:00', 'available_to' => '12:00:00'],
            ['id' => 11, 'name' => 'PSEC Room 1', 'type' => 'PSEC', 'description' => 'Salle de réunion PSEC', 'available_day' => 'Friday', 'available_from' => '14:00:00', 'available_to' => '15:00:00'],
        ];
        Room::insert($reservations);
    }
}
