<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('media', function (Blueprint $table) {
            $table->text('description')->nullable();
            $table->decimal('rating', 3, 1)->nullable();
            $table->unsignedSmallInteger('episodes')->nullable();
            $table->text('image_url')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('media', function (Blueprint $table) {
            $table->dropColumn(['description', 'rating', 'episodes', 'image_url']);
        });
    }
};
