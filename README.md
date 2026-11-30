# Ruang Baca — Portal Pameran Buku Kampus

## Identitas Mahasiswa
- **Nama:** Christian Louis Alviano
- **NIM:** 250040147
- **Kelas:** BC254

## Deskripsi Proyek
Ruang Baca adalah portal informasi dan pendaftaran Pameran Buku Kampus. Situs ini membantu mahasiswa dan masyarakat umum melihat kategori koleksi buku, lokasi stan, jadwal diskusi, serta melakukan pendaftaran kunjungan. Desain menggunakan nuansa hijau, krem, dan oranye dengan tipografi editorial untuk menghadirkan suasana literasi yang hangat.

Proyek dibuat sebagai aplikasi front-end statis menggunakan HTML, CSS, dan JavaScript native. Data pendaftaran dan sesi login disimulasikan pada browser menggunakan `localStorage`; tidak ada backend atau database sungguhan.

## Fitur
1. Informasi acara, tanggal, jam, lokasi umum, dan navigasi.
2. Daftar kategori koleksi buku beserta area/nomor stan.
3. **Fitur khusus NIM 250040147:** filter koleksi buku berdasarkan kategori (Semua, Fiksi, Pengembangan Diri, Teknologi, dan Sejarah).
4. Jadwal sesi diskusi buku pada dua hari acara.
5. Form pendaftaran dengan validasi nama, email, nomor WhatsApp, kategori buku, dan persetujuan.
6. Data pendaftaran ditampilkan kembali dalam tabel.
7. Login demo asinkron menggunakan `async/await`, token dummy, dashboard peserta, dan logout.
8. Penyimpanan pendaftaran dan status sesi dengan `localStorage`.
9. Tampilan responsif untuk desktop dan perangkat mobile.

## Cara Menjalankan
1. Unduh atau clone repository ini.
2. Buka folder proyek.
3. Buka `index.html` melalui browser. Untuk pengalaman pengembangan, dapat menggunakan ekstensi Live Server di Visual Studio Code.
4. Tidak diperlukan instalasi package atau build tools.

## Kredensial Login Demo
- **Email:** `peserta@ruangbaca.id`
- **Password:** `baca2026`

Untuk melihat data pendaftaran di dashboard, lakukan pendaftaran menggunakan email demo tersebut, lalu login. Data hanya tersimpan pada browser/perangkat yang digunakan.

## Publikasi
- **Repository GitHub:** `ISI_DENGAN_URL_REPOSITORY`
- **GitHub Pages:** `ISI_DENGAN_URL_GITHUB_PAGES`

Setelah repository dibuat dan GitHub Pages diaktifkan, ganti dua nilai di atas dengan URL sebenarnya.

## Konsep Web yang Diterapkan

### Browser, Client, Server, HTTP/HTTPS, DNS, Hosting, dan CORS
Browser merupakan aplikasi yang digunakan untuk membuka situs. Dalam proyek ini browser bertindak sebagai client yang meminta dan menampilkan file HTML, CSS, serta JavaScript. Pada publikasi, GitHub Pages berperan sebagai hosting/server statis yang mengirimkan file situs melalui HTTP/HTTPS. DNS menerjemahkan nama domain menjadi alamat server agar browser dapat menemukan hosting. CORS adalah kebijakan browser yang membatasi permintaan lintas origin; proyek ini tidak melakukan fetch ke API eksternal sehingga tidak membutuhkan konfigurasi CORS khusus.

### HTML Semantik dan Multimedia
Struktur menggunakan elemen semantik seperti `header`, `nav`, `main`, `section`, `article`, `aside`, `form`, dan `footer`. Navigasi memakai tautan menuju bagian halaman. Ilustrasi buku dibuat dengan elemen HTML dan CSS sebagai konten visual yang relevan dengan tema pameran.

### Form dan Validasi Sisi Klien
Form menggunakan input `text`, `email`, `tel`, `select`, dan `checkbox`. Atribut `required`, `minlength`, dan `pattern` membantu validasi browser. JavaScript memeriksa ulang nomor telepon, mengolah data, menampilkan umpan balik, lalu menyimpan data pendaftaran.

### CSS, Box Model, Flexbox, dan Grid
CSS menggunakan selector elemen, class, ID, pseudo-class, dan media query. `box-sizing: border-box` diterapkan sebagai dasar box model. Flexbox digunakan pada header, navigasi, tombol, dan susunan informasi. CSS Grid digunakan pada hero, kartu kategori, form, dan dashboard. Media query menyesuaikan tata letak untuk layar kecil.

### JavaScript, DOM, Event Handling, dan ES6
JavaScript menggunakan `const`, `let`, arrow function, template literal, optional chaining, destructuring melalui `FormData`, dan fungsi terpisah. DOM diakses melalui `querySelector`; event listener menangani filter, submit form, login, logout, dan menu mobile. Data dinamis ditampilkan kembali ke tabel dan dashboard.

### Async/Await dan Simulasi Login
Fungsi `authenticate()` menggunakan `async/await` dan `Promise` dengan jeda simulasi. Jika kredensial demo cocok, aplikasi membuat token dummy dan menyimpannya. Jika tidak cocok, aplikasi menampilkan pesan kesalahan. Token tersebut hanya untuk pembelajaran dan tidak aman sebagai autentikasi produksi.

### Web Storage
`localStorage` digunakan untuk menyimpan data pendaftaran dan status sesi agar tetap tersedia setelah halaman dimuat ulang pada browser yang sama. Aplikasi menangani kondisi ketika data atau sesi belum tersedia dengan nilai default dan menyembunyikan dashboard jika belum login.

### Git, GitHub, dan GitHub Pages
Source code disimpan di repository GitHub public. Perkembangan proyek harus direkam setidaknya dalam lima commit yang bermakna. GitHub Pages digunakan untuk menerbitkan situs statis dari branch repository.

## Saran Minimal Lima Commit
Gunakan commit terpisah yang benar-benar dilakukan selama pengerjaan, misalnya:
1. `chore: buat struktur awal proyek`
2. `feat: tambah halaman informasi pameran buku`
3. `style: terapkan desain responsif dan layout`
4. `feat: tambah filter kategori dan form pendaftaran`
5. `feat: tambah login demo dan dashboard peserta`
6. `docs: lengkapi README dan petunjuk publikasi`

> Catatan keamanan: akun, password, dan token di proyek ini adalah data demo. Jangan gunakan password pribadi. Karena aplikasi sepenuhnya berjalan di browser, data dapat diubah oleh pengguna dan bukan sistem autentikasi atau penyimpanan yang aman.
