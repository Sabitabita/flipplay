<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

// Public routes
Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
});

Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{medium}', [MediaController::class, 'show']);

// Stream file media publik agar tidak terkena 403 dari symlink/server statis
Route::get('/media-file/{path}', function (string $path) {
    $cleanPath = str_replace('\\', '/', ltrim($path, '/'));
    abort_unless(Storage::disk('public')->exists($cleanPath), 404);

    return response()->file(Storage::disk('public')->path($cleanPath));
})->where('path', '.*');

// Protected routes (JWT)
Route::middleware('auth:api')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::get('me', [AuthController::class, 'me']);
        Route::post('logout', [AuthController::class, 'logout']);
    });

    // Endpoint khusus Creator Studio (role creator)
    Route::middleware('role:creator')->group(function () {
        Route::post('/media', [MediaController::class, 'store']);
        Route::put('/media/{medium}', [MediaController::class, 'update']);
        Route::patch('/media/{medium}', [MediaController::class, 'update']);
        Route::delete('/media/{medium}', [MediaController::class, 'destroy']);
    });

    // Endpoint user login

// Endpoint koleksi pribadi user
Route::get('/me/collection', [UserController::class, 'show']);
Route::post('/me/collection', [UserController::class, 'addToCollection']);
Route::delete('/me/collection/{medium}', [UserController::class, 'removeFromCollection']);

});
