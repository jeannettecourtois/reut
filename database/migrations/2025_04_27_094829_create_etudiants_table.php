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
        Schema::create('students', function (Blueprint $table) {
            $table->uuid('id')->primary(); // UUID
            $table->string('name'); // nom de famille
            $table->string('surname'); // prénom
            $table->string('email')->unique();
            $table->enum('status', ['NON_MEMBER', 'MEMBER', 'PRESIDENT', 'PAE', 'POLES', 'BDE', 'VICE_PRESIDENT'])->default('NON_MEMBER');
            $table->foreignId('role_id')->nullable()->constrained('roles')->onDelete('set null');
            $table->boolean('dark_theme')->default(false);
            $table->string('language')->default('fr');
            $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
