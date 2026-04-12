<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        "name",
        "description",
        "price",
        "img",
        "status",
        "cat_id"
    ];




    public function Categories()
    {
        return $this->belongsTo(Category::class,"cat_id");
    }



    public function orderItems(){
        return $this->hasMany(OrderItem::class);
    }



    public function items(){
        return $this->hasMany(Cart_item::class);
    }
}
