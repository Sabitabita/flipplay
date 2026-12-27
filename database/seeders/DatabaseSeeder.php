<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'role' => 'user',
        ]);

        User::factory()->create([
            'name' => 'Creator FlipPlay',
            'email' => 'creator@example.com',
            'password' => 'password',
            'role' => 'creator',
        ]);

        $this->call([
            CreatorSeeder::class,
            MediaSeeder::class,
        ]);
    }
}
