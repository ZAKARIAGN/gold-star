<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "subject" => "required|string|max:255",
            "message" => "required|string|max:1000"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }

        Contact::create([
            "subject" => $request->subject,
            "message" => $request->message,
            "user_id" => Auth::id()
        ]);

        return response()->json([
            "status" => true,
            "message" => "Message sent successfully",
        ], 201);
    }
}