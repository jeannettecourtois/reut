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
        Schema::create('associations_students', function (Blueprint $table) {
    $table->uuid('student_id');
    $table->unsignedBigInteger('association_id');

    $table->primary(['student_id', 'association_id']);

    $table->foreign('student_id')->references('id')->on('students')->onDelete('cascade');
    $table->foreign('association_id')->references('id')->on('associations')->onDelete('cascade');
});

        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('associations_students');
    }
};
