<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'sabita@example.com'],
            [
                'name' => 'Sabita Rahmadani',
                'password' => Hash::make('password123'),
                'role' => 'user',
            ]
        );
    }
}
