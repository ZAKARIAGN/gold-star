<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Container\Attributes\Auth;
use Illuminate\Http\Request;

class OrdersController extends Controller
{
    public function store(Request $request)
    {
        $userId = auth()->id();
        $validated = $request->validate([
            'user_id' => 'nullable|exists:users,id',
            'client_phone' => 'nullable|string|max:20',
            'address' => 'required|string|max:255',
            "note" => "nullable|string|max:500",
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.qtte' => 'required|integer|min:1',
        ]);

        $totalPrice = 0;

        foreach ($validated['items'] as $item) {
            $product = Product::find($item['product_id']);
            $totalPrice += $product->price * $item['qtte'];
        }

        $order = Order::create([
            'user_id' => $userId,
            'client_phone' => $validated['client_phone'],
            'note' => $validated["note"] ?? "",
            'total_price' => $totalPrice,
            'address' => $validated['address'],

        ]);


        foreach ($validated['items'] as $item) {
            $product = Product::find($item['product_id']);

            $order->items()->create([
                'product_id' => $product->id,
                'name' => $product->name,
                'qtte' => $item['qtte'],
                'price' => $product->price,
                "status" => "pending",
                'total_price' => $product->price * $item['qtte'],
            ]);
        }


        if (auth()->check()) {
            $userID = auth()->id();

            $cart = \App\Models\Cart::where("user_id", $userID)->first();

            if ($cart) {
                $cart->Cart_items()->delete();
                $cart->delete();
            }
        }



        $order->refresh();

        return response()->json([
            'status' => true,
            'message' => 'Order created successfully',
            'order' => $order->load('items.itemProduct')
        ], 201);
    }





    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => "required|in:pending,confirmed,preparing,delivered,canceled"
        ]);

        $order = Order::findOrFail($id);

        $order->status = $validated["status"];
        $order->save();


        return response()->json([
            'status' => true,
            'message' => 'Order status updated successfully',
            'order' => $order
        ]);
    }



    public function index()
    {
        $orders = Order::with("user")->with("items.itemProduct")->get();
        return response()->json([
            'status' => true,
            'orders' => $orders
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



        $orders = Order::where('ref', 'like', "%${query}%")
            ->with("items.itemProduct")->get();


        return response()->json([
            'status' => true,
            'orders' => $orders
        ]);
    }





    public function getOrdersByUser()
    {
        $userID = auth()->id();
        $orders = Order::where("user_id", $userID)
            ->with("user")
            ->with("items.itemProduct")
            ->get();
        return response()->json([
            "status" => true,
            "orders" => $orders
        ]);
    }
}

