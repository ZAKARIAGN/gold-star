<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;

class OrdersController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();
        $validated = $request->validate([
            'user_id' => 'nullable|exists:users,id',
            'f_client_name' => 'nullable|string|max:255',
            'l_client_name' => 'nullable|string|max:255',
            'client_email' => 'nullable|email|max:255',
            'client_phone' => 'nullable|string|max:20',
            'status' => 'required|in:pending,confirmed,preparing,delivered,canceled',
            'address' => 'required|string|max:255',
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
            'user_id' => $validated['user_id'] ?? null,
            'f_client_name' => $validated['f_client_name'] ?? ($user?->f_name ?? null),
            'l_client_name' => $validated['l_client_name'] ?? ($user?->l_name ?? null),
            'client_email' => $validated['client_email'] ?? $user?->email,
            'client_phone' => $validated['client_phone'] ?? $user?->phone,
            'total_price' => $totalPrice,
            'status' => $validated['status'],
            'address' => $validated['address'],

        ]);


        foreach ($validated['items'] as $item) {
            $product = Product::find($item['product_id']);

            $order->items()->create([
                'product_id' => $product->id,
                'name' => $product->name,
                'qtte' => $item['qtte'],
                'price' => $product->price,
                'total_price' => $product->price * $item['qtte'],
            ]);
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
        $orders = Order::with("items.itemProduct")->get();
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
}

