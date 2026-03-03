<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Carbon\Carbon;
use Illuminate\Container\Attributes\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Str;

class reservationController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();


        $validator = Validator::make($request->all(), [
            'reservation_date' => 'required|date',
            'reservation_time' => 'required',
            'number_of_person' => 'required|integer|min:1',
            'f_client_name' => 'required|string|max:255',
            'l_client_name' => 'required|string|max:255',
            'client_email' => 'required|email|max:255',
            'client_phone' => 'required|string|max:20',
            'note' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        
        $reservationDateTime = Carbon::parse(
            $request->reservation_date . ' ' . $request->reservation_time
        );

        if ($reservationDateTime <= Carbon::now()) {

            $validator->errors()->add(
                'reservation_date',
                'Reservation must be in the future.'
            );

            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $validated = $validator->validated();

        $reservation = Reservation::create([
            'user_id' => $user?->id,
            'f_client_name' => $validated['f_client_name'],
            'l_client_name' => $validated['l_client_name'],
            'client_email' => $validated['client_email'],
            'client_phone' => $validated['client_phone'],
            'reservation_date' => $validated['reservation_date'],
            'reservation_time' => $validated['reservation_time'],
            'number_of_person' => $validated['number_of_person'],
            'note' => $validated['note'] ?? null,
            'status' => "pending",
            'reservation_ref' => \Str::upper(\Str::random(6)) . rand(100, 999),
        ]);

        return response()->json([
            "status" => true,
            "message" => "Reservation created successfully",
            "reservation" => $reservation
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
