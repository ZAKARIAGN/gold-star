<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Container\Attributes\Auth;
use Illuminate\Http\Request;
use Str;

class reservationController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'reservation_date' => 'required|date|after_or_equal:today',
            'reservation_time' => 'required',
            'number_of_person' => 'required|integer|min:1',
            'f_client_name' => 'nullable|string|max:255',
            'l_client_name' => 'nullable|string|max:255',
            'client_email' => 'nullable|email|max:255',
            'client_phone' => 'nullable|string|max:20',
            'note' => 'nullable|string|max:500',
            'status' => 'required|in:pending,confirmed,canceled,completed,no_show',
            'user_id' => 'nullable|exists:users,id',

        ]);


        $reservation = Reservation::create([
            'user_id' => $validated['user_id'] ?? ($user?->id ?? null),
            'f_client_name' => $validated['f_client_name'] ?? ($user?->f_name ?? null),
            'l_client_name' => $validated['l_client_name'] ?? ($user?->l_name ?? null),
            'client_email' => $validated['client_email'] ?? $user?->email,
            'client_phone' => $validated['client_phone'] ?? $user?->phone,
            'reservation_date' => $validated["reservation_date"],
            "reservation_time" => $validated["reservation_time"],
            "number_of_person" => $validated["number_of_person"],
            "note" => $validated["note"],
            "status" => $validated["status"],
            'reservation_ref' => Str::upper(Str::random(6)) . rand(100, 999),

        ]);



        return response()->json([
            "status" => true,
            "message" => 'Reservation created successfully',
            'reservation' => $reservation
        ], 201);
    }




    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,confirmed,canceled,completed,no_show',
        ]);

        $reservation = Reservation::findOrFail($id);
        $reservation->status = $validated["status"];
        $reservation->save();


        return response()->json([
            'status' => true,
            'message' => 'Reservation status updated successfully',
            'reservation' => $reservation
        ]);
    }



    public function index()
    {
        $reservation = Reservation::get();
        return response()->json([
            'status' => true,
            'reservations' => $reservation
        ], 200);
    }





    public function search(Request $request)
    {
        $query = $request->query('q');
        if (!$query) {
            return response()->json([
                'status' => false,
                'message' => 'Search keyword is required'
            ], 400);
        }



        $reservations = Reservation::where('reservation_ref', 'like', "%${query}%")->get();


        return response()->json([
            'status' => true,
            'reservations' => $reservations
        ]);
    }

}
