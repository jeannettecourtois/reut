<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Association;

class AssociationSeeder extends Seeder
{
    public function run(): void
    {
        Association::create(['name' => 'Bureau des étudiants']);
        Association::create(['name' => 'Club Musique']);
        Association::create(['name' => 'Club Théâtre']);
    }
}
