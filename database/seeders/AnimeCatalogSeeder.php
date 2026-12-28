<?php

namespace Database\Seeders;

use App\Models\Media;
use Illuminate\Database\Seeder;

class AnimeCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $animeList = [
            [
                'title' => 'Attack on Titan',
                'genre' => 'Action, Drama, Fantasy',
                'release_year' => 2013,
                'rating' => 9.1,
                'episodes' => 25,
                'description' => 'Kemanusiaan berjuang bertahan hidup di balik tembok besar dari ancaman para Titan.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
            ],
            [
                'title' => 'My Hero Academia',
                'genre' => 'Action, School, Superhero',
                'release_year' => 2016,
                'rating' => 7.9,
                'episodes' => 13,
                'description' => 'Izuku Midoriya bermimpi menjadi pahlawan di dunia tempat hampir semua orang memiliki kekuatan khusus.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/10/78745l.jpg',
            ],
            [
                'title' => 'My Hero Academia Season 2',
                'genre' => 'Action, School, Superhero',
                'release_year' => 2017,
                'rating' => 8.1,
                'episodes' => 25,
                'description' => 'Para siswa U.A. menghadapi tantangan baru dan mengembangkan kemampuan mereka.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/12/85221l.jpg',
            ],
            [
                'title' => 'One Punch Man',
                'genre' => 'Action, Comedy, Superhero',
                'release_year' => 2015,
                'rating' => 8.5,
                'episodes' => 12,
                'description' => 'Saitama adalah pahlawan yang mampu mengalahkan musuh hanya dengan satu pukulan.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/12/76049l.jpg',
            ],
            [
                'title' => 'My Hero Academia Season 3',
                'genre' => 'Action, School, Superhero',
                'release_year' => 2018,
                'rating' => 8.0,
                'episodes' => 25,
                'description' => 'Deku dan teman-temannya menghadapi ujian serta ancaman penjahat yang semakin besar.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1319/92084l.jpg',
            ],
            [
                'title' => 'Death Note',
                'genre' => 'Mystery, Psychological, Thriller',
                'release_year' => 2006,
                'rating' => 8.6,
                'episodes' => 37,
                'description' => 'Light Yagami menemukan buku misterius yang dapat membunuh siapa pun yang namanya tertulis di dalamnya.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/9/9453l.jpg',
            ],
            [
                'title' => 'Fullmetal Alchemist Brotherhood',
                'genre' => 'Action, Adventure, Fantasy',
                'release_year' => 2009,
                'rating' => 9.1,
                'episodes' => 64,
                'description' => 'Dua saudara mencari batu bertuah untuk mengembalikan tubuh mereka setelah eksperimen alkimia yang gagal.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1208/94745l.jpg',
            ],
            [
                'title' => 'Your Name',
                'genre' => 'Romance, Drama, Supernatural',
                'release_year' => 2016,
                'rating' => 8.8,
                'episodes' => 1,
                'description' => 'Dua remaja yang tidak saling mengenal tiba-tiba mengalami pertukaran tubuh secara misterius.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/5/87048l.jpg',
            ],
            [
                'title' => 'Hunter x Hunter',
                'genre' => 'Action, Adventure, Fantasy',
                'release_year' => 2011,
                'rating' => 9.0,
                'episodes' => 148,
                'description' => 'Gon memulai perjalanan menjadi Hunter dan mencari ayahnya.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/11/33657l.jpg',
            ],
            [
                'title' => 'Demon Slayer',
                'genre' => 'Action, Fantasy, Historical',
                'release_year' => 2019,
                'rating' => 8.4,
                'episodes' => 26,
                'description' => 'Tanjiro menjadi pemburu iblis demi menyelamatkan adiknya yang berubah menjadi iblis.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
            ],
            [
                'title' => 'Nausicaa of the Valley of the Wind',
                'genre' => 'Adventure, Fantasy, Sci-Fi',
                'release_year' => 1984,
                'rating' => 8.3,
                'episodes' => 1,
                'description' => 'Putri Nausicaa berusaha menjaga perdamaian antara manusia dan alam yang tercemar.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/10/75914l.jpg',
            ],
            [
                'title' => 'A Silent Voice',
                'genre' => 'Drama, Romance',
                'release_year' => 2016,
                'rating' => 8.9,
                'episodes' => 1,
                'description' => 'Seorang pemuda berusaha menebus kesalahan masa lalunya kepada teman sekolah yang tuli.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1122/96435l.jpg',
            ],
            [
                'title' => 'Attack on Titan Season 2',
                'genre' => 'Action, Drama, Fantasy',
                'release_year' => 2017,
                'rating' => 8.5,
                'episodes' => 12,
                'description' => 'Rahasia di balik para Titan mulai terungkap dan mengancam keselamatan umat manusia.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/4/84177l.jpg',
            ],
            [
                'title' => 'One Piece',
                'genre' => 'Action, Adventure, Fantasy',
                'release_year' => 1999,
                'rating' => 8.7,
                'episodes' => 1000,
                'description' => 'Monkey D. Luffy berlayar bersama kru Topi Jerami untuk mencari harta karun legendaris One Piece.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg',
            ],
            [
                'title' => 'Attack on Titan Season 3 Part 2',
                'genre' => 'Action, Drama, Fantasy',
                'release_year' => 2019,
                'rating' => 9.0,
                'episodes' => 10,
                'description' => 'Pertarungan besar untuk merebut kembali Wall Maria membawa para tokoh pada kebenaran mengejutkan.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1517/100633l.jpg',
            ],
            [
                'title' => 'Spirited Away',
                'genre' => 'Adventure, Fantasy, Supernatural',
                'release_year' => 2001,
                'rating' => 8.8,
                'episodes' => 1,
                'description' => 'Chihiro terjebak di dunia roh dan harus menemukan cara menyelamatkan orang tuanya.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/6/79597l.jpg',
            ],
            [
                'title' => 'Assassination Classroom',
                'genre' => 'Action, Comedy, School',
                'release_year' => 2015,
                'rating' => 8.1,
                'episodes' => 22,
                'description' => 'Kelas 3-E mendapat tugas membunuh guru mereka yang memiliki kekuatan luar biasa.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/5/75639l.jpg',
            ],
            [
                'title' => 'Haikyuu',
                'genre' => 'Sports, Comedy, School',
                'release_year' => 2014,
                'rating' => 8.4,
                'episodes' => 25,
                'description' => 'Hinata dan tim voli SMA Karasuno berjuang untuk mencapai kejuaraan nasional.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/7/76014l.jpg',
            ],
            [
                'title' => 'Assassination Classroom Season 2',
                'genre' => 'Action, Comedy, School',
                'release_year' => 2016,
                'rating' => 8.5,
                'episodes' => 25,
                'description' => 'Kelas 3-E melanjutkan misi mereka sambil menghadapi pilihan sulit tentang masa depan.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/8/77966l.jpg',
            ],
            [
                'title' => 'Jujutsu Kaisen',
                'genre' => 'Action, Fantasy, Supernatural',
                'release_year' => 2020,
                'rating' => 8.6,
                'episodes' => 24,
                'description' => 'Yuji Itadori memasuki dunia penyihir jujutsu setelah menelan benda terkutuk yang sangat kuat.',
                'image_url' => 'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
            ],
        ];

        foreach ($animeList as $anime) {
            Media::updateOrCreate(
                ['title' => $anime['title']],
                array_merge($anime, ['type' => 'anime'])
            );

            $this->command?->info('Tersimpan: ' . $anime['title']);
        }

        $this->command?->info('Selesai! 20 data anime diproses.');
    }
}
