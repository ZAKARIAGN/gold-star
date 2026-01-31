<?php

namespace Database\Seeders;

use App\Models\User;
use Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class userSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ["email" => "admin@gmail.com",],
            ['f_name' => 'admin', "l_name" => "admin", "phone" => "0649961829", "password" => Hash::make('admin123'), "role_id" => 1, "created_at" => now(), "updated_at" => now()]
        );
    }
}
