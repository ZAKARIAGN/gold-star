<?php

namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

        protected $table = 'users';
    protected $fillable = [
        'f_name',
        'l_name',
        'email',
        'password',
        'role_id',
    ];

       protected $hidden = [
        'password',
        'remember_token',
    ];


    public function role()
    {
        return $this->belongsTo(Role::class);
    }


    public function mainOrder() {
    return $this->belongsTo(Order::class);
}

public function reservation(){
    return $this->hasMany(Reservation::class);
}


public function cart(){
    return $this->belongsTo(Cart::class);
}



public function contacts(){
    return $this->hasMany(Contact::class);
}


}
