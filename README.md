# FlipPlay — Backend API & Frontend Integration (Modul 6)

Aplikasi FlipPlay yang melanjutkan REST API Laravel dari Modul 4–5 (autentikasi JWT, RBAC role `user`/`creator`/`admin`, upload file) dan diintegrasikan dengan frontend JavaScript murni (ES Modules).

## Teknologi
- **Backend**: [Laravel](https://laravel.com/docs/routing), SQLite / MySQL, JWT Auth
- **Frontend**: HTML, CSS, JavaScript (ES Modules), Fetch API (`apiFetch`)

## Struktur Folder
- `app/`, `routes/`, `database/` — Backend REST API Laravel FlipPlay
- `config/cors.php` — Konfigurasi CORS (`allowed_origins`)
- `public/storage` — Symlink hasil `php artisan storage:link` untuk akses file upload
- `frontend/` (atau folder frontend terpisah) — `index.html`, `login.html`, `register.html`, `creator-studio.html`, `js/config.js`, `js/api.js`, `js/auth.js`, `js/media.js`
- `docs/` / root — Postman Collection (`flipplay.postman_collection.json`)

## Cara Instalasi & Menjalankan Backend
1. Masuk ke folder backend dan install dependensi: `composer install`
2. Salin environment: `cp .env.example .env` (di PowerShell: `Copy-Item .env.example .env`)
3. Generate key & JWT secret:
   - `php artisan key:generate`
   - `php artisan jwt:secret`
4. Siapkan database & storage:
   - `php artisan migrate --seed`
   - `php artisan storage:link`
5. Jalankan server API: `php artisan serve` (default `http://127.0.0.1:8000`)

## Cara Menjalankan Frontend
1. Pastikan `API_BASE_URL` di `js/config.js` mengarah ke `http://127.0.0.1:8000/api`.
2. Pastikan `allowed_origins` di `config/cors.php` memuat origin frontend (misalnya `http://127.0.0.1:5500`), lalu jalankan `php artisan config:clear`.
3. Jalankan `login.html` / `index.html` melalui Live Server.

## Akun Demo
Sesuaikan kredensial di bawah ini dengan data pada `DatabaseSeeder` / `UserSeeder` proyek kamu:
- **User**: `user@flipplay.test` / `password` (role: `user`)
- **Creator**: `creator@flipplay.test` / `password` (role: `creator`)

## Dokumentasi Endpoint API

| Method | Endpoint | Auth | Role | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Tidak | Public | Registrasi akun baru (`user`) |
| POST | `/api/auth/login` | Tidak | Public | Login dan mengembalikan token JWT serta `user` |
| GET | `/api/auth/me` | Ya (Bearer) | Semua role login | Mengambil profil pengguna aktif |
| POST | `/api/auth/logout` | Ya (Bearer) | Semua role login | Logout dan menginvalidasi token |
| GET | `/api/media` | Opsional/Publik | Public / Auth | Menampilkan katalog konten FlipPlay (`file_url`) |
| POST | `/api/media` | Ya (Bearer) | `creator`, `admin` | Menambah konten + upload file (`FormData`) |
| POST + `_method=PATCH` | `/api/media/{id}` | Ya (Bearer) | `creator`, `admin` | Mengubah konten + opsional ganti file (`FormData`) |
| DELETE | `/api/media/{id}` | Ya (Bearer) | `creator`, `admin` | Menghapus konten |

## Postman Collection
Impor file Postman Collection proyek untuk menguji alur register, login, `me`, `logout`, serta CRUD + upload file `/api/media`.

## Lisensi
Backend Laravel menggunakan lisensi [MIT](https://opensource.org/licenses/MIT).
