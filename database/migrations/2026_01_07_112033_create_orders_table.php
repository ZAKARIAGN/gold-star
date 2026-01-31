<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string("ref")->unique();
            $table->foreignId("user_id")->nullable()->constrained()->onDelete("set null");
            $table->string("f_client_name");
            $table->string("l_client_name");
            $table->string("client_email");
            $table->decimal("total_price", 10, 2);
            $table->enum('status', ['pending', 'confirmed', 'preparing', 'delivered', 'canceled']);
            $table->string("address");
            $table->string("client_phone");
            $table->timestamp('date')->useCurrent();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
