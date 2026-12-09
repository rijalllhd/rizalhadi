# Portofolio Rizal Hadi Musthofani

Buka `index.html` di browser untuk melihat situs. Semua halaman memakai HTML, CSS, dan JavaScript biasa. Perubahan langsung terlihat setelah halaman dimuat ulang.

## Mengedit profil

Buka `js/data.js`. Di bagian `SITE`, ubah nama, lokasi, teks perkenalan, foto profil, atau jalur PDF pada `cv`. Jika memperbarui CV untuk situs yang sudah tayang, gunakan nama file baru agar pengunjung mendapat versi terbaru. Isi `email` untuk menampilkan formulir kontak. Formulir membuka aplikasi email pengunjung. Tautan sosial akan muncul setelah alamatnya diisi.

## Menambahkan karya pertama

1. Pilih kategori di `DATA` dalam `js/data.js`. Tersedia `proyek`, `uiux`, `foto`, dan `video`.
2. Untuk proyek pertama, aktifkan contoh di daftar `proyek` dengan menghapus tanda `//` di depan kedua baris objek. Ganti judul, ringkasan, dan teknologinya. Beri setiap proyek `id` yang unik.
3. Simpan gambar di subfolder `assets/` sesuai kategori. Isi `gambar` bila proyek sudah memiliki tangkapan layar. Proyek dengan `gambar: []` tetap bisa ditampilkan.
4. Buka `proyek.html` dan muat ulang untuk memeriksa hasilnya.

Untuk studi kasus, foto, video, atau proyek yang lebih lengkap, salin satu objek dari kategori yang sesuai di `js/contoh-karya.js`. Letakkan di dalam kurung siku daftar tujuan, lalu sesuaikan isinya. Pisahkan dua objek dengan koma. Contoh lama tersimpan di file tersebut dan hanya muncul di situs jika disalin ke `js/data.js`.

- **Proyek** menggunakan `unggulan: true` untuk uraian lengkap. Gunakan `false` dan isi `kelompok` untuk daftar ringkas.
- **UI/UX** memuat layar desain, masalah, solusi, hasil, dan tautan prototipe.
- **Foto** menggunakan `src` untuk lokasi gambar. Isi `alt` dengan deskripsi visual serta `w` dan `h` dengan ukuran aslinya.
- **Video** menggunakan `thumb` untuk sampul dan `youtube` untuk ID video, atau `file` untuk jalur MP4 lokal.

Daftar yang masih kosong boleh dibiarkan. Situs menampilkan keterangan singkat pada halaman kategori tersebut.

## Mengubah tampilan

Warna, tipografi, dan lebar konten ada di awal `css/style.css`. Teks biografi dan daftar keahlian ada di `tentang.html`. Navigasi, indeks karya, serta tampilan koleksi dibentuk di `js/site.js`.

## Menayangkan di Vercel

Impor folder ini sebagai proyek statis. Pilih preset **Other** dan biarkan perintah build serta direktori output kosong.
