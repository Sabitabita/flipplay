<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CreatorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'creator@flipplay.test'],
            [
                'name' => 'FlipPlay Creator',
                'password' => 'password123',
                'role' => 'creator',
            ]
        );
    }
}
