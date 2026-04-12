<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    protected $fillable = [
        "user_id"
    ];




    function user(){
        return $this->belongsTo(User::class);
    }

    function Cart_items(){
        return $this->hasMany(Cart_item::class);
    }
}
