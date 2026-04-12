<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Cart_item;
use Illuminate\Http\Request;
use Validator;

class CartController extends Controller
{

    public function index()
    {
        $carts = Cart_item::whereHas("cart", function ($q) {
            $q->where("user_id", auth()->id());
        })->with("product")->get();

        $totalPrice = 0;
        foreach ($carts as $item) {
            $totalPrice += $item->qtte * $item->product->price;
        }

        return response()->json([
            "status" => true,
            "items" => $carts,
            "total" => number_format($totalPrice, 2, '.', '')
        ]);
    }


    
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "product_id" => "required|exists:products,id",
            "qtte" => "required|integer|min:1"
        ]);


        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }
        $cart = Cart::firstOrCreate([
            "user_id" => auth()->id()
        ]);






        $item = Cart_item::where('cart_id', $cart->id)
            ->where("product_id", $request->product_id)
            ->first();

        if ($item) {
            $item->increment("qtte", $request->qtte);
        } else {
            Cart_item::create([
                "cart_id" => $cart->id,
                "product_id" => $request->product_id,
                "qtte" => $request->qtte
            ]);
        }



        return response()->json([
            "status" => true,
            "message" => "the dishes added to panel with success"
        ]);
    }


    public function addQtte(Request $request, $id)
    {
        $item = Cart_item::findOrFail($id);
        $item->increment("qtte", 1);
    }

    public function minseQtte(Request $request, $id)
    {
        $item = Cart_item::findOrFail($id);
        if ($item->qtte <= 1) {
            $item->delete();
        } else {
            $item->decrement("qtte", 1);
        }

    }







    public function destroy($id)
    {
        $item = Cart_item::findOrFail($id);
        $item->delete();
    }
}
