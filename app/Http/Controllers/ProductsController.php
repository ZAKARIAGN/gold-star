<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Validator;

class ProductsController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "name" => "required|string|max:255",
            "description" => "required|string",
            "price" => ["required", "regex:/^\d+(\.\d{1,2})?$/"],
            "img" => "required|string",
            "status" => "required|string|in:available,unavailable",
            "cat_id" => "required|integer|exists:categories,id"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }
        $imgPath = null;
        if ($request->img) {
            try {
                $imgData = $request->img;

                list($type, $imgData) = explode(';', $imgData);
                list(, $imgData) = explode(',', $imgData);

                $imgData = base64_decode($imgData);

                $extension = explode('/', $type)[1];

                $filename = time() . '_' . uniqid() . '.' . $extension;

                $folderPath = public_path('uploads/products');
                if (!file_exists($folderPath)) {
                    mkdir($folderPath, 0755, true);
                }

                file_put_contents($folderPath . '/' . $filename, $imgData);
                $imgPath = 'uploads/products/' . $filename;

            } catch (\Exception $e) {
                return response()->json([
                    "status" => false,
                    "message" => "Failed to process image",
                    "error" => $e->getMessage()
                ], 422);
            }
        }

        $product = Product::create([
            "name" => $request->name,
            "description" => $request->description,
            "price" => $request->price,
            "img" => $imgPath,
            "status" => $request->status,
            "cat_id" => $request->cat_id,
        ]);

        $product->load('Categories');

        return response()->json([
            "status" => true,
            "message" => "The product added successfully",
            "product" => $product
        ], 201);
    }


    function update(Request $request, $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'status' => false,
                'message' => "Product not found"
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            "name" => "required|string|max:255",
            "description" => "required|string",
            "price" => ["required", "regex:/^\d+(\.\d{1,2})?$/"],
            "img" => "nullable|string", // Make it nullable for updates
            "status" => "required|string|in:available,unavailable",
            "cat_id" => "required|integer|exists:categories,id"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()
            ], 422);
        }

        if ($request->has('img')) {
            if (strpos($request->img, 'data:image') === 0) {
                try {
                    if ($product->img && file_exists(public_path($product->img))) {
                        unlink(public_path($product->img));
                    }

                    $imgData = $request->img;

                    list($type, $imgData) = explode(';', $imgData);
                    list(, $imgData) = explode(',', $imgData);

                    $imgData = base64_decode($imgData);

                    $extension = explode('/', $type)[1];

                    $filename = time() . '_' . uniqid() . '.' . $extension;

                    $folderPath = public_path('uploads/products');
                    if (!file_exists($folderPath)) {
                        mkdir($folderPath, 0755, true);
                    }

                    file_put_contents($folderPath . '/' . $filename, $imgData);
                    $product->img = 'uploads/products/' . $filename;

                } catch (\Exception $e) {
                    return response()->json([
                        "status" => false,
                        "message" => "Failed to process image",
                        "error" => $e->getMessage()
                    ], 422);
                }
            }
        }

        $product->name = $request->name;
        $product->description = $request->description;
        $product->price = $request->price;
        $product->status = $request->status;
        $product->cat_id = $request->cat_id;
        $product->save();



        $product->load('Categories');

        return response()->json([
            'status' => true,
            'message' => "The product updated successfully",
            'product' => $product
        ], 200);
    }


    public function destroy($id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json([
                'message' => "Product introuvable"
            ], 404);
        }
        $product->delete();
        return response()->json([
            "status" => true,
            "message" => "the product deleted with success"
        ], 200);
    }



    public function index()
    {
        $products = Product::with("Categories")->get();
        return response()->json([
            'status' => true,
            'products' => $products,
        ], 200);
    }



    public function show($id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json([
                'message' => "Product introuvable"
            ], 404);
        }
        return response()->json([
            'status' => true,
            'product' => $product,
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

        // 2️⃣ Search logic
        $products = Product::where('name', 'like', "%{$query}%")
            ->with('categories')
            ->get();

        return response()->json([
            'status' => true,
            'products' => $products
        ], 200);
    }



}
