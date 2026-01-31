<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = [
        "order_id",
        "product_id",
        "name",
        "qtte",
        "price",
        "total_price",
    ];

    public function order(){
        return $this->belongsTo(Order::class);
    }

    // صحح العلاقة هنا
    public function itemProduct(){
        return $this->belongsTo(Product::class, 'product_id');
    }
}