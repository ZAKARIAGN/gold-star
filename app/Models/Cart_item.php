<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart_item extends Model
{
    protected $fillable = [
        "cart_id",
        "product_id",
        "qtte",
        "total_price"
    ];


    public function cart(){
        return $this->belongsTo(Cart::class);
    }
}
