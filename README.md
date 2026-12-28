# FlipPlay — Platform Katalog Anime dan Koleksi Pribadi

## 1. Deskripsi Proyek

FlipPlay merupakan aplikasi web katalog media hiburan digital yang dikembangkan sebagai proyek Praktikum Pemrograman Web. Aplikasi ini berfokus pada penyediaan katalog anime serta pengelolaan koleksi anime pribadi pengguna.

Melalui FlipPlay, pengunjung dapat melihat katalog anime dan informasi yang tersedia, seperti judul, genre, deskripsi, rating, jumlah episode, serta gambar sampul. Pengguna yang telah memiliki akun dapat melakukan registrasi dan login untuk mengakses fitur koleksi pribadi. Pengguna dapat menambahkan anime ke koleksi dan menghapus anime yang sudah tidak ingin disimpan.

FlipPlay juga menyediakan fitur Creator Studio yang digunakan oleh pengguna dengan role Creator untuk mengelola data media, mulai dari menambahkan, mengubah, hingga menghapus data media.

Aplikasi ini dikembangkan dengan konsep client-server. Backend menggunakan Laravel sebagai REST API untuk mengelola data, autentikasi, dan hak akses pengguna. Frontend menggunakan HTML, CSS, dan JavaScript untuk menampilkan antarmuka serta berkomunikasi dengan backend melalui Fetch API.

## 2. Teknologi yang Digunakan

### Backend
- Laravel
- PHP
- MySQL
- JWT Authentication
- REST API

### Frontend
- HTML
- CSS
- JavaScript
- Fetch API
- ES Modules

### Tools
- Visual Studio Code
- Laragon
- Composer
- Postman
- Git dan GitHub
- Live Server

## 3. Struktur Folder Proyek

Proyek FlipPlay terdiri dari dua bagian utama, yaitu backend dan frontend.

### Backend

```text
flipplay/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   └── Resources/
│   └── Models/
├── config/
├── database/
│   ├── migrations/
│   └── seeders/
├── routes/
│   └── api.php
├── storage/
├── .env.example
├── composer.json
└── artisan
```

### Frontend

```text
flipplay-frontend/
├── js/
│   ├── api.js
│   ├── auth.js
│   ├── config.js
│   ├── media.js
│   └── collection.js
├── index.html
├── login.html
├── register.html
├── creator-studio.html
├── collection.html
└── style.css
```

## 4. Persiapan Instalasi

Pastikan perangkat telah memiliki:
- PHP yang kompatibel dengan versi Laravel proyek.
- Composer.
- MySQL atau Laragon.
- Web browser.
- Visual Studio Code.
- Ekstensi Live Server pada Visual Studio Code.

Clone repository backend dan frontend ke komputer:

```bash
git clone [URL_REPOSITORY_BACKEND]
git clone [URL_REPOSITORY_FRONTEND]
```

Masuk ke masing-masing folder proyek sebelum menjalankan perintah instalasi.

## 5. Instalasi dan Konfigurasi Backend

### 5.1 Masuk ke Folder Backend

```bash
cd flipplay
```

### 5.2 Instalasi Dependency

```bash
composer install
```

### 5.3 Membuat File Environment

Salin file `.env.example` menjadi `.env`.

Pada Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 5.4 Konfigurasi Database

Buat database dengan nama `flipplay` melalui phpMyAdmin atau MySQL.

Kemudian sesuaikan konfigurasi database pada file `.env`:

```env
APP_NAME=FlipPlay
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay
DB_USERNAME=root
DB_PASSWORD=
```

Sesuaikan username dan password database dengan konfigurasi MySQL yang digunakan.

### 5.5 Generate Application Key

```bash
php artisan key:generate
```

### 5.6 Konfigurasi JWT

Generate secret JWT menggunakan perintah berikut apabila konfigurasi package JWT pada proyek telah tersedia:

```bash
php artisan jwt:secret
```

Pastikan nilai secret tersimpan pada file `.env`, bukan ditulis langsung di source code.

### 5.7 Migrasi Database

```bash
php artisan migrate
```

### 5.8 Mengisi Data Awal Anime

Jalankan seeder katalog anime:

```bash
php artisan db:seed --class=AnimeCatalogSeeder
```

Seeder digunakan untuk memasukkan data awal anime ke database.

### 5.9 Storage Link

Jika aplikasi menggunakan penyimpanan file pada disk public, jalankan:

```bash
php artisan storage:link
```

### 5.10 Menjalankan Backend

```bash
php artisan serve
```

Backend secara default berjalan pada:

```text
http://127.0.0.1:8000
```

Base URL API:

```text
http://127.0.0.1:8000/api
```

## 6. Instalasi dan Konfigurasi Frontend

### 6.1 Masuk ke Folder Frontend

Buka folder `flipplay-frontend` menggunakan Visual Studio Code.

### 6.2 Konfigurasi Alamat Backend API

Buka file `js/config.js`, kemudian pastikan alamat API sesuai dengan alamat backend:

```javascript
export const API_BASE_URL = 'http://127.0.0.1:8000/api';
```

Jika backend dijalankan pada alamat atau port yang berbeda, sesuaikan alamat tersebut.

### 6.3 Menjalankan Frontend

1. Buka folder frontend menggunakan Visual Studio Code.
2. Buka file `index.html`.
3. Klik kanan dan pilih **Open with Live Server**.
4. Frontend akan terbuka melalui browser.

Alamat frontend yang digunakan dalam pengembangan:

```text
http://127.0.0.1:5501
```

Pastikan backend dan frontend sama-sama berjalan agar aplikasi dapat digunakan.

## 7. Fitur Aplikasi dan Cara Penggunaannya

### 7.1 Registrasi

- Buka halaman Register.
- Masukkan nama, email, dan password.
- Kirim formulir registrasi.
- Setelah registrasi berhasil, pengguna dapat melakukan login.

### 7.2 Login dan Autentikasi

- Buka halaman Login.
- Masukkan email dan password akun.
- Setelah login berhasil, token autentikasi disimpan untuk digunakan ketika mengakses endpoint yang membutuhkan autentikasi.
- Pengguna dapat melakukan logout melalui tombol Logout.

### 7.3 Katalog Anime

- Buka halaman Beranda.
- Sistem menampilkan daftar anime dari backend.
- Pengguna dapat melihat informasi anime yang tersedia, seperti judul, genre, deskripsi, rating, jumlah episode, dan gambar sampul jika tersedia.

### 7.4 Koleksi Pribadi

- Login menggunakan akun User.
- Buka halaman Beranda.
- Pilih anime yang ingin disimpan.
- Klik tombol **Tambah ke Koleksi**.
- Buka menu **Koleksi Saya** untuk melihat anime yang telah disimpan.
- Klik tombol hapus pada anime untuk mengeluarkannya dari koleksi.

### 7.5 Creator Studio

- Login menggunakan akun dengan role Creator.
- Buka menu **Creator Studio**.
- Isi formulir untuk menambahkan data media.
- Gunakan fitur edit untuk memperbarui data media.
- Gunakan fitur hapus untuk menghapus data media.

Fitur pengelolaan media hanya dapat diakses oleh pengguna dengan hak akses Creator.

### 7.6 Logout

- Klik tombol Logout pada navigasi.
- Sistem akan menghapus token autentikasi dari penyimpanan browser.
- Pengguna akan diarahkan kembali ke halaman login.

## 8. Akun Demo

Akun berikut digunakan untuk pengujian aplikasi:

| Role | Email |
|---|---|
| User | sabita@example.com |
| Creator | creator@example.com |

Password menggunakan password yang telah diatur pada database lokal. Password tidak dicantumkan dalam dokumentasi repository.

## 9. Dokumentasi Endpoint API

Base URL:

```text
http://127.0.0.1:8000/api
```

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |
| GET | `/auth/me` | Mendapatkan informasi pengguna login |
| POST | `/auth/logout` | Logout pengguna |
| GET | `/media` | Menampilkan katalog media |
| GET | `/media/{id}` | Menampilkan detail media |
| POST | `/media` | Menambahkan media (Creator) |
| PUT | `/media/{id}` | Memperbarui media (Creator) |
| PATCH | `/media/{id}` | Memperbarui media (Creator) |
| DELETE | `/media/{id}` | Menghapus media (Creator) |
| GET | `/me/collection` | Menampilkan koleksi pribadi |
| POST | `/me/collection` | Menambahkan media ke koleksi |
| DELETE | `/me/collection/{id}` | Menghapus media dari koleksi |

Endpoint yang membutuhkan autentikasi menggunakan Bearer Token pada header Authorization.

## 10. Pengujian API dengan Postman

Proyek menyediakan Postman Collection untuk melakukan pengujian endpoint API FlipPlay.

Pengujian mencakup:
- Registrasi dan login.
- Pengambilan informasi pengguna.
- Pengambilan daftar dan detail media.
- Penambahan, perubahan, dan penghapusan media oleh Creator.
- Pengambilan koleksi pribadi.
- Penambahan dan penghapusan media dari koleksi.

Setiap request perlu dijalankan dan diperiksa hasil responsnya untuk memastikan endpoint berjalan sesuai fungsinya.

## 11. Konfigurasi Keamanan

- Kredensial database disimpan pada file `.env`.
- Secret key aplikasi dan JWT tidak ditulis langsung di source code.
- File `.env` tidak boleh diunggah ke repository publik.
- Endpoint yang membutuhkan autentikasi menggunakan Bearer Token.
- Hak akses Creator diterapkan pada endpoint pengelolaan media.

## 12. Catatan Pengembangan

FlipPlay dikembangkan secara bertahap dengan mengintegrasikan frontend dan backend. Backend bertanggung jawab terhadap pengelolaan data, autentikasi, validasi, serta hak akses. Frontend bertanggung jawab menampilkan data dan mengirimkan permintaan ke backend menggunakan Fetch API.

Pengembangan selanjutnya dapat dilakukan dengan menambahkan fitur berdasarkan Development Challenge yang diberikan pada saat UAP.

---

**FlipPlay — Praktikum Pemrograman Web**
