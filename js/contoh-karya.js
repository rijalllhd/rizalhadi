// Arsip isian awal. Salin objek yang dibutuhkan ke daftar di js/data.js.
// File ini tidak dimuat oleh situs.
const contohKarya = {

  /* ---------- PROYEK ----------
     unggulan: true  → tampil besar dengan tangkapan layar
     unggulan: false → tampil di daftar bawah, dikelompokkan oleh "kelompok"
                       (contoh: "Eksperimen", "Proyek lama"; kosong = "Proyek lainnya")

     tautan: [{ label, url }] — kosongkan [] jika belum ada   */
  proyek: [
    {
      id: "pixora",

      nama: "Pixora",
      singkat: "Photo booth keliling di Bogor, lengkap dengan web AR",
      deskripsi: "Layanan photo booth yang datang ke acara Anda. Saya membuat landing page-nya dan aplikasi web AR yang berjalan langsung di browser: kamera mengenali target gambar lalu menampilkan objek 3D di atasnya.",
      teknologi: ["MindAR.js", "A-Frame", "Supabase"],
      tahun: "",
      unggulan: true,
      tautan: [],
      gambar: [
        { src: "assets/proyek/pixora-1.svg", alt: "Landing page Pixora", cap: "Landing page dengan harga dan kontak WhatsApp" },
        { src: "assets/proyek/pixora-2.svg", alt: "Tampilan AR Pixora", cap: "Tampilan AR di browser" }
      ]
    },
    {
      id: "sisfor-kspm",

      nama: "Sisfor KSPM SV IPB",
      singkat: "Sistem informasi web untuk KSPM SV IPB",
      deskripsi: "Situs publik dan panel admin untuk kelompok studi pasar modal di Sekolah Vokasi IPB. Ada halaman profil, acara, galeri, e-library, serta dasbor statistik untuk admin dan anggota.",
      teknologi: ["Laravel", "Blade", "Tailwind CSS", "Chart.js"],
      tahun: "",
      unggulan: true,
      tautan: [],
      gambar: [
        { src: "assets/proyek/kspm-1.svg", alt: "Dasbor admin KSPM", cap: "Dasbor admin dengan grafik" },
        { src: "assets/proyek/kspm-2.svg", alt: "Halaman publik KSPM", cap: "Halaman publik" }
      ]
    },
    {
      id: "iot-dashboard",

      nama: "Dasbor Monitoring IoT",
      singkat: "Pantau data sensor secara langsung, dengan notifikasi WhatsApp",
      deskripsi: "Dasbor web yang membaca data sensor dari Firebase Realtime Database dan menampilkannya dalam grafik. Peringatan dikirim lewat WhatsApp ketika nilai melewati batas.",
      teknologi: ["Laravel 11", "Firebase", "Chart.js", "Fonnte"],
      tahun: "",
      unggulan: true,
      tautan: [],
      gambar: [
        { src: "assets/proyek/iot-1.svg", alt: "Dasbor sensor IoT", cap: "Grafik data sensor" },
        { src: "assets/proyek/iot-2.svg", alt: "Daftar perangkat IoT", cap: "Daftar perangkat dan status" }
      ]
    },
    {
      id: "bobot-sapi",

      nama: "Estimasi Bobot Sapi",
      singkat: "Memperkirakan bobot sapi dari foto",
      deskripsi: "Eksperimen computer vision untuk menaksir bobot sapi dari foto samping dan belakang, memakai dataset BMGF LivestockWeight di Kaggle. Saya membandingkan beberapa arsitektur untuk menurunkan selisih (MAE) terhadap bobot asli.",
      teknologi: ["Python", "TensorFlow", "MobileNetV2", "EfficientNetB0"],
      tahun: "",
      unggulan: true,
      tautan: [],
      gambar: [
        { src: "assets/proyek/sapi-1.svg", alt: "Hasil model estimasi bobot", cap: "Hasil prediksi model" },
        { src: "assets/proyek/sapi-2.svg", alt: "Grafik pelatihan model", cap: "Grafik pelatihan" }
      ]
    },
    {
      id: "blender-unity",
      kelompok: "Eksperimen",
      nama: "Alur aset Blender ke Unity",
      singkat: "Catatan ekspor FBX/glTF, UV unwrapping, baking tekstur, dan material URP",
      deskripsi: "",
      teknologi: ["Blender", "Unity", "Python"],
      tahun: "",
      unggulan: false,
      tautan: []
    },
    {
      id: "blender-unity",
      kelompok: "Eksperimen",
      nama: "Alur aset Blender ke Unity",
      singkat: "Catatan ekspor FBX/glTF, UV unwrapping, baking tekstur, dan material URP",
      deskripsi: "",
      teknologi: ["Blender", "Unity", "Python"],
      tahun: "",
      unggulan: false,
      tautan: []
    }
  ],

  /* ---------- UI/UX ----------
     Satu entri = satu studi kasus. Entri di bawah hanya CONTOH,
     ganti dengan karya UI/UX Anda yang sebenarnya.
     layar: gambar desain (taruh di assets/uiux/), w & h = ukuran asli.
     prototipe: tautan Figma/prototipe (boleh kosong).               */
  uiux: [
    {
      id: "contoh-aplikasi",

      nama: "Contoh: aplikasi pemesanan layanan",
      jenis: "Aplikasi mobile",
      peran: "UI/UX designer",
      alat: ["Figma"],
      durasi: "",
      ringkasan: "Ganti dengan satu kalimat tentang apa yang Anda desain dan untuk siapa.",
      masalah: "Tulis masalah pengguna yang ingin diselesaikan. Contoh: pelanggan bingung memilih paket dan jadwal.",
      solusi: "Tulis keputusan desain utama Anda. Contoh: alur pemesanan tiga langkah dengan ringkasan harga yang selalu terlihat.",
      hasil: "Tulis hasilnya, misalnya hasil uji coba dengan pengguna atau umpan balik yang Anda terima.",
      prototipe: "",
      layar: [
        { src: "assets/uiux/app-1.svg", alt: "Layar beranda aplikasi", w: 390, h: 844 },
        { src: "assets/uiux/app-2.svg", alt: "Layar pilihan layanan", w: 390, h: 844 },
        { src: "assets/uiux/app-3.svg", alt: "Layar konfirmasi pesanan", w: 390, h: 844 }
      ]
    },
    {
      id: "contoh-dasbor",

      nama: "Contoh: dasbor admin web",
      jenis: "Web",
      peran: "UI/UX designer",
      alat: ["Figma"],
      durasi: "",
      ringkasan: "Ganti dengan satu kalimat tentang dasbor yang Anda rancang.",
      masalah: "Tulis masalah yang ingin diselesaikan.",
      solusi: "Tulis keputusan desain utama Anda.",
      hasil: "Tulis hasilnya.",
      prototipe: "",
      layar: [
        { src: "assets/uiux/web-1.svg", alt: "Dasbor dengan grafik", w: 1280, h: 800 },
        { src: "assets/uiux/web-2.svg", alt: "Daftar data", w: 1280, h: 800 }
      ]
    }
  ],

  /* ---------- FOTO ----------
     Taruh file foto di assets/foto/ lalu ganti "src".
     w & h = lebar & tinggi asli (agar tata letak tidak melompat).
     kategori bebas Anda tentukan; filter dibuat otomatis.     */
  foto: [
    { src: "assets/foto/foto-1.svg", judul: "Contoh foto 1", kategori: "Lanskap", lokasi: "Bogor", tahun: "2026", alt: "Contoh foto lanskap", w: 1200, h: 800 },
    { src: "assets/foto/foto-2.svg", judul: "Contoh foto 2", kategori: "Jalanan", lokasi: "Bogor", tahun: "2026", alt: "Contoh foto jalanan", w: 800, h: 1200 },
    { src: "assets/foto/foto-3.svg", judul: "Contoh foto 3", kategori: "Lanskap", lokasi: "", tahun: "2026", alt: "Contoh foto lanskap malam", w: 1200, h: 800 },
    { src: "assets/foto/foto-4.svg", judul: "Contoh foto 4", kategori: "Potret", lokasi: "", tahun: "2026", alt: "Contoh foto potret", w: 1000, h: 1000 },
    { src: "assets/foto/foto-5.svg", judul: "Contoh foto 5", kategori: "Acara", lokasi: "", tahun: "2026", alt: "Contoh foto acara", w: 1200, h: 800 },
    { src: "assets/foto/foto-6.svg", judul: "Contoh foto 6", kategori: "Jalanan", lokasi: "", tahun: "2026", alt: "Contoh foto jalanan siang", w: 800, h: 1000 },
    { src: "assets/foto/foto-7.svg", judul: "Contoh foto 7", kategori: "Acara", lokasi: "", tahun: "2026", alt: "Contoh foto acara sore", w: 1200, h: 800 },
    { src: "assets/foto/foto-8.svg", judul: "Contoh foto 8", kategori: "Lanskap", lokasi: "", tahun: "2026", alt: "Contoh foto berkabut", w: 1200, h: 800 }
  ],

  /* ---------- VIDEO ----------
     Isi salah satu:
       youtube: "ID_VIDEO"           (bagian setelah v= di URL YouTube)
       file:    "assets/video/x.mp4" (file lokal; hati-hati ukuran repo)
     thumb = gambar sampul.                                        */
  video: [
    { judul: "Contoh video 1", deskripsi: "Ganti dengan deskripsi singkat videonya.", kategori: "Sinematik", durasi: "1:20", tahun: "2026", thumb: "assets/video/video-1.svg", youtube: "", file: "" },
    { judul: "Contoh video 2", deskripsi: "Ganti dengan deskripsi singkat videonya.", kategori: "Acara", durasi: "2:05", tahun: "2026", thumb: "assets/video/video-2.svg", youtube: "", file: "" },
    { judul: "Contoh video 3", deskripsi: "Ganti dengan deskripsi singkat videonya.", kategori: "Sinematik", durasi: "0:45", tahun: "2026", thumb: "assets/video/video-3.svg", youtube: "", file: "" },
    { judul: "Contoh video 4", deskripsi: "Ganti dengan deskripsi singkat videonya.", kategori: "Acara", durasi: "3:10", tahun: "2026", thumb: "assets/video/video-4.svg", youtube: "", file: "" }
  ]
};
