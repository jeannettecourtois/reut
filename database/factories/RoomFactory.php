<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Carbon\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Room>
 */
class RoomFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    
    
    
    
    public function definition(): array
{
    // Start from 8:00 am to 8:00 pm
    $startCarbon = \Carbon\Carbon::createFromTime(8, 0)
        ->addMinutes($this->faker->numberBetween(0, 14 * 60)); // 14h max => 8h + 14h = 22h

    // Adds between 1 to 2 hours
    $endCarbon = (clone $startCarbon)->addMinutes($this->faker->numberBetween(60, 120));

    return [
        //All the possible rooms
        'name' => $this->faker->unique()->randomElement([
            'Meet 1', 'Meet 2', 'Danse 1', 'Danse 2', 'Art', 'Music 1', 'Music 2', 'PSEC', 'PVDC', 'PTE', 'PAE'
        ]),
        'type' => $this->faker->randomElement(['MDE', 'music', 'danse', 'art']),
        'description' => $this->faker->sentence(), //we'll see later if this is necessary
        'available_day' => $this->faker->dateTimeBetween('now', '+1 week')->format('Y-m-d'),
        'available_from' => $startCarbon->format('H:i:s'),
        'available_to' => $endCarbon->format('H:i:s'),
    ];
}


}