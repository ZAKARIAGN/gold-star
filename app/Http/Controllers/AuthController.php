<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use Auth;
use Hash;
use Illuminate\Http\Request;
use Validator;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'f_name' => 'required|string|max:255',
            'l_name' => 'required|string|max:255',
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                'unique:users,email',
                'regex:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/'
            ],
            'phone' => [
                'required',
                'string',
                'max:255',
                'regex:/^[0-9]{10}$/'
            ],
            'password' => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }



        $role = Role::where('roleName', 'user')->first();
        $user = User::create([
            "f_name" => $request->f_name,
            "l_name" => $request->l_name,
            "email" => $request->email,
            "phone" => $request->phone,
            "password" => Hash::make($request->password),
            "role_id" => $role->id
        ]);


        $input['f_name'] = $user->f_name;
        $input['l_name'] = $user->l_name;
        $input['email'] = $user->email;
        $input['phone'] = $user->phone;
        $input['role_id'] = $user->role_id;


        return response()->json([
            "status" => true,
            'message' => "Your account is created successfely",
            "user" => $input
        ], 201);
    }





    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "email" => "required|email",
            'password' => "required|string|min:8"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }

        if (!Auth::attempt($request->only("email", "password"))) {
            return response()->json([
                "status" => false,
                "errors" => [
                    "incorrect" => ["Email ou mot de passe incorrect"]
                ]
            ], 401);
        }

        $user = Auth::user()->load('role');
        $token = $user->createToken("App")->plainTextToken;

        $input = [
            'id' => $user->id,
            'name_f' => $user->f_name,
            'name_l' => $user->l_name,
            'email' => $user->email,
            'phone' => $user->phone,
            'role_id' => $user->role_id,
            'token' => $token,
        ];

        if ($user->role && $user->role->roleName === "admin") {
            $redirect = "/admin/dashboard";
        } else {
            $redirect = "/user/home";
        }

        return response()->json([
            'status' => true,
            'user' => $input,
            'message' => "login successful",
            'redirect_to' => $redirect
        ], 200);
    }
}
