<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        Role::create(['name' => 'Étudiant']);
        Role::create(['name' => 'Président']);
        Role::create(['name' => 'Etudiant Membre']);
        Role::create(['name' => 'Poles']);
    }
}

