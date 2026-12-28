<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MediaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $cleanPath = $this->file_path
            ? str_replace('\\', '/', ltrim($this->file_path, '/'))
            : null;

        return [
            'id' => $this->id,
            'title' => $this->title,
            'type' => $this->type,
            'genre' => $this->genre,
            'release_year' => $this->release_year,

            // Data tambahan katalog anime
            'description' => $this->description,
            'rating' => $this->rating,
            'episodes' => $this->episodes,
            'image_url' => $this->image_url,

            // File yang diunggah melalui Creator Studio
            'file_path' => $cleanPath,
            'file_url' => $cleanPath
                ? url('/api/media-file/' . $cleanPath)
                : null,

            'users' => UserResource::collection(
                $this->whenLoaded('users')
            ),

            'created_at' => $this->created_at,
        ];
    }
}
