<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\Media;
use Illuminate\Http\Request;

class UserController extends Controller
{
    // Melihat koleksi milik akun yang sedang login
    public function show(Request $request)
    {
        $user = $request->user();
        $user->load('media');

        return new UserResource($user);
    }

    // Menambahkan anime ke koleksi pribadi
    public function addToCollection(Request $request)
    {
        $validated = $request->validate([
            'media_id' => ['required', 'integer', 'exists:media,id'],
        ]);

        $user = $request->user();

        if ($user->media()->where('media_id', $validated['media_id'])->exists()) {
            return response()->json([
                'message' => 'Anime sudah ada di koleksi kamu.',
            ], 409);
        }

        $user->media()->attach($validated['media_id']);
        $user->load('media');

        return response()->json([
            'message' => 'Anime berhasil ditambahkan ke koleksi.',
            'data' => new UserResource($user),
        ], 200);
    }

    // Menghapus anime dari koleksi pribadi
    public function removeFromCollection(
        Request $request,
        Media $medium
    ) {
        $user = $request->user();

        $user->media()->detach($medium->id);
        $user->load('media');

        return response()->json([
            'message' => 'Anime berhasil dihapus dari koleksi.',
            'data' => new UserResource($user),
        ], 200);
    }
}
