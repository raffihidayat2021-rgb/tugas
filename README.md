# Sistem Informasi RT 005 / RW 003 Kelurahan Mandiraja

Project frontend menggunakan HTML5, CSS3, JavaScript Vanilla, dan Bootstrap 5.3.3.

## Folder foto

```text
images/
├── hero-lingkungan.jpg

├── lingkungan-rt.jpg
├── kebersihan-lingkungan.jpg
├── edukasi-warga.jpg
└── galeri/
    ├── kegiatan-warga.jpg
    ├── kegiatan-sosial.jpg
    ├── kebersamaan-warga.jpg
    ├── program-sosial.jpg
    ├── acara-komunitas.jpg
    └── kegiatan-bersama.jpg
```

## Memasukkan foto asli

Folder `images/` dan `images/galeri/` disiapkan untuk foto asli milik kelompok. Tidak ada logo atau ilustrasi placeholder yang digunakan sebagai foto. Masukkan foto dengan nama file dan lokasi persis seperti daftar di atas.

| Nama file | Foto yang disarankan |
|---|---|
| `hero-lingkungan.jpg` | Foto lingkungan/perumahan RT untuk gambar utama Beranda |
| `ambulance.jpg` | Foto mobil ambulans |
| `lingkungan-rt.jpg` | Foto lingkungan atau area RT untuk halaman Profil |
| `kebersihan-lingkungan.jpg` | Foto kegiatan kebersihan/kerja bakti |
| `edukasi-warga.jpg` | Foto kegiatan edukasi atau sosialisasi warga |
| `galeri/kegiatan-warga.jpg` | Dokumentasi kegiatan warga |
| `galeri/kegiatan-sosial.jpg` | Dokumentasi kegiatan sosial |
| `galeri/kebersamaan-warga.jpg` | Dokumentasi kebersamaan warga |
| `galeri/program-sosial.jpg` | Dokumentasi program sosial |
| `galeri/acara-komunitas.jpg` | Dokumentasi acara komunitas |
| `galeri/kegiatan-bersama.jpg` | Dokumentasi kegiatan bersama |

Gunakan format JPG/JPEG. Jika memakai PNG atau nama berbeda, sesuaikan atribut `src` pada `index.html`. Sebaiknya gunakan foto landscape untuk gambar utama dan dokumentasi.

## Cara menjalankan
1. Ekstrak folder project dari ZIP.
2. Masukkan foto asli ke folder `images/` dan `images/galeri/` sesuai nama di atas.
3. Buka folder dengan Visual Studio Code lalu jalankan `index.html` menggunakan Live Server, atau buka langsung di browser.
4. Koneksi internet diperlukan untuk memuat Bootstrap dan Bootstrap Icons dari CDN.

## Login simulasi
Halaman login hanya untuk demonstrasi frontend. Isi username dan password apa saja, lalu pilih peran Warga atau Pengurus/Admin. Login bukan autentikasi sungguhan dan tidak aman untuk penggunaan produksi.

## File pengembangan
- `index.html`: halaman utama dan halaman layanan.
- `login.html`: halaman login.
- `style.css`: CSS khusus website.
- `script.js`: interaksi website.

## Batasan
Formulir, login, dashboard, dan hak akses masih berupa simulasi. Data belum disimpan ke backend atau database. Bootstrap 5.3.3 dan Bootstrap Icons dimuat melalui CDN.

## Navigasi responsif
- Desktop menggunakan navbar floating pill di bagian atas.
- Mobile menggunakan bottom tab bar dengan ikon dan label.
- Status menu aktif mengikuti halaman/section yang dibuka.

## Navigasi responsif
- Desktop: navbar floating pill di bagian atas.
- Mobile: bottom tab bar fixed di bagian bawah layar.

## Animasi navigasi
- Floating pill desktop masuk dengan animasi turun, lalu mengecil dan menambah efek blur saat halaman discroll.
- Bottom tab mobile memakai maksimal lima menu, indikator aktif bergerak seperti thumb zone, serta animasi tekan pada ikon.
