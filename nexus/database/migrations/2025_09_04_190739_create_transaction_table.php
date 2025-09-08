<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transaction', function (Blueprint $table) {
            $table->id();
            $table->integer('user_id');
            $table->enum('type', ['deposit','withdraw','transfer']);
            $table->enum('status', ['Pending','Completed','Failed'])->default('Pending');
            $table->decimal('amount', 10, 2); 
            $table->string('currency')->default('USD');
            $table->string('gateway')->default('stripe');
            $table->string('reference')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaction');
    }
};
