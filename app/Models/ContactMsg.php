<?php


use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class ContactMsg extends Model
{
    protected $fillable = [
        "subject",
        "message",
        "user_id"
    ];



    public function user(){
        return $this->belongsTo(User::class);
    }
}
