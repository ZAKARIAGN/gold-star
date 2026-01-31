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
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
                        $table->string('reservation_ref', 20)->unique();
            $table->date("reservation_date");
            $table->time("reservation_time");
            $table->integer("number_of_person");
            $table->string("f_client_name");
            $table->string("l_client_name");
            $table->string("client_email");
            $table->string("client_phone");
            $table->text("note");

            $table->enum('status', [
                'pending',
                'confirmed',
                'canceled',
                'completed',
                'no_show'
            ])->default('pending');
            $table->foreignId("user_id")->constrained()->onDelete("cascade");

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
