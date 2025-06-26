<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ReservationSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('reservations')->insert([
            [
                'date' => '2025-06-26',
                'start_time' => '10:00:00',
                'end_time' => '12:00:00',
                'recurrence' => 'none',
                'status' => 'confirmed',
                'open_to_others' => true,
                'student_id' => 1,
                'room_id' => 1,
                'association_id' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

