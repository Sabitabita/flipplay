<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isPartialUpdate = $this->isMethod('PATCH')
            || $this->isMethod('PUT')
            || in_array(strtoupper((string) $this->input('_method')), ['PATCH', 'PUT'], true);

        $mediaId = $this->route('medium') ?? $this->route('media');

        return [
            'title' => [
                $isPartialUpdate ? 'sometimes' : 'required',
                'string',
                'max:255',
                Rule::unique('media', 'title')->ignore($mediaId),
            ],
            'type' => [$isPartialUpdate ? 'sometimes' : 'required', 'string', 'max:100'],
            'genre' => [$isPartialUpdate ? 'sometimes' : 'required', 'string', 'max:100'],
            'release_year' => ['nullable', 'integer', 'min:1900', 'max:2100'],
            'file_path' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
            'description' => ['nullable', 'string', 'max:5000'],
            'rating' => ['nullable', 'numeric', 'min:0', 'max:10'],
            'episodes' => ['nullable', 'integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul media wajib diisi',
            'title.unique' => 'Judul media sudah terdaftar',
            'type.required' => 'Jenis media wajib diisi',
            'genre.required' => 'Genre media wajib diisi',
            'file_path.image' => 'File harus berupa gambar',
            'file_path.mimes' => 'Format gambar harus jpg, jpeg, png, atau webp',
            'file_path.max' => 'Ukuran file maksimal 10 MB',
        ];
    }
}
