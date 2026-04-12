<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $fillable = [
        "reservation_date",
        "reservation_time",
        "number_of_person",
        "client_phone",
        "note",
        "reservation_ref",
        "status",
        "user_id"
    ];
    
    public $timestamps = false;

    public function user(){
        return $this->belongsTo(User::class);
    }
}
