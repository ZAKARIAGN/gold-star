<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\OrdersController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\reservationController;
use Illuminate\Support\Facades\Route;

Route::post("/register", [AuthController::class, "register"]);
Route::post("/login", [AuthController::class, "login"]);

Route::get('/products/search', [ProductsController::class, 'search']);
Route::get('/products', [ProductsController::class, 'index']);
Route::get('/products/{id}', [ProductsController::class, 'show']);

Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {


    Route::post('/products', [ProductsController::class, 'store']);
    Route::put('/products/{id}', [ProductsController::class, 'update']);
    Route::delete('/products/{id}', [ProductsController::class, 'destroy']);


    Route::get('/orders', [OrdersController::class, 'index']);
    Route::patch('/orders/{id}/status', [OrdersController::class, 'update']);
    Route::post('/orders', [OrdersController::class, 'store']);

    Route::get('/reservation', [reservationController::class, 'index']);
    Route::patch('/reservation/{id}/status', [reservationController::class, 'update']);
    Route::post('/reservation', [reservationController::class, 'store']);

});


Route::middleware(['auth:sanctum', 'role:user'])->group(function () {
    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::put('/addQtte/{id}', [CartController::class, 'addQtte']);
    Route::put('/minseQtte/{id}', [CartController::class, 'minseQtte']);    
    Route::delete('/cart/{id}', [CartController::class, 'destroy']);

    Route::post('/orders', [OrdersController::class, 'store']);
    Route::get('/ordersByUser', [OrdersController::class, 'getOrdersByUser']);

    Route::post('/contact', [ContactController::class, 'store']);

    Route::post('/reservation', [reservationController::class, 'store']);
    Route::get('/reservation-history', [reservationController::class, 'getReservationByUser']);

});











Route::get('/order/search', [OrdersController::class, 'search']);
Route::get('/reservation/search', [reservationController::class, 'search']);

