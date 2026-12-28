<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{

public function index(Request $request)
{
    $query = Media::query();

    if ($request->filled('search')) {
        $query->where('title', 'like', '%' . $request->search . '%');
    }

    $perPage = min(max((int) $request->query('per_page', 20), 1), 50);

    return MediaResource::collection(
        $query->orderBy('id')->paginate($perPage)
    );
}


    public function store(StoreMediaRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('file_path')) {
            $data['file_path'] = $request->file('file_path')->store('media', 'public');
        }

        $media = Media::create($data);

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Media $medium)
    {
        $medium->load('users');

        return new MediaResource($medium);
    }

    public function update(StoreMediaRequest $request, Media $medium)
    {
        $data = $request->validated();

        if ($request->hasFile('file_path')) {
            if ($medium->file_path && Storage::disk('public')->exists($medium->file_path)) {
                Storage::disk('public')->delete($medium->file_path);
            }

            $data['file_path'] = $request->file('file_path')->store('media', 'public');
        }

        $medium->update($data);

        return new MediaResource($medium);
    }

    public function destroy(Media $medium)
    {
        if ($medium->file_path && Storage::disk('public')->exists($medium->file_path)) {
            Storage::disk('public')->delete($medium->file_path);
        }

        $medium->delete();

        return response()->json([
            'message' => 'Media berhasil dihapus',
        ], 200);
    }
}
