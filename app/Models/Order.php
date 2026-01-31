<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Str;

class Order extends Model
{
    protected $fillable = [
        "ref",
        "user_id",
        "f_client_name",
        "l_client_name",
        "client_email",
        "client_phone",
        "total_price",
        "status",
        "address",
    ];


    protected static function boot()
    {
        parent::boot();
        static::creating(function ($order) {
            $order->ref = 'ORD-' . date('Ymd') . '-' . strtoupper(Str::random(6));
        });
    }






    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }


    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}
