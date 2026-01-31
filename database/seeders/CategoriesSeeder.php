<?php

namespace Database\Seeders;

use App\Models\Categories;
use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        Category::insert([
            ["cat"=>'MainDishes',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'SideDishes',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'Salads',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'FastFood',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'Desserts',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'Drinks',"created_at"=>now(),"updated_at"=>now()],
            ["cat"=>'Pizzas',"created_at"=>now(),"updated_at"=>now()],
        ]);

        
    }
}
