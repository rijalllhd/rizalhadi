// Profil yang dipakai di beranda, navigasi, dan halaman kontak.
window.SITE = {
  nama: "Rizal Hadi Musthofani",
  lokasi: "Bogor, Indonesia",
  tagline: "Saya membangun aplikasi web dan merancang antarmuka, dari dasbor pemantauan hingga prototipe aplikasi seluler.",
  fotoProfil: "assets/profil-rizal.png",
  cv: "assets/CV_Rizal_Hadi_Musthofani.pdf",
  email: "rizalhadi.pro@gmail.com",
  telepon: "+628985500689",
  sosial: {
    github: "https://github.com/rijalllhd",
    linkedin: "https://www.linkedin.com/in/rijalllhd/"
  }
};

// Isi satu daftar saat karyanya siap. Daftar kosong boleh dibiarkan.
// Contoh lengkap untuk setiap kategori tersedia di contoh-karya.js.
window.DATA = {
  proyek: [
    {
      id: "SolarRoofGIS",
      nama: "SolarRoofGIS",
      singkat: "Peta potensi listrik tenaga surya di Bogor",
      deskripsi: "SolarRoofGIS menggabungkan data bangunan Google Open Buildings V3 dengan Global Solar Atlas untuk memperkirakan produksi listrik dan nilai ekonominya pada atap di Kota dan Kabupaten Bogor.",
      teknologi: ["React", "PostGIS", "Leaflet.js", "QGIS"],
      tahun: "2026",
      unggulan: true,
      tautan: ["https://solarroofgis.vercel.app/"],
      gambar: [
        { src: "assets/proyek/solarroofgis/1.png", alt: "Potensi listrik dari atap di Bogor", cap: "Potensi listrik dari atap di Bogor" },
        { src: "assets/proyek/solarroofgis/2.png", alt: "Estimasi untuk satu bangunan", cap: "Estimasi untuk satu bangunan" },
        { src: "assets/proyek/solarroofgis/3.png", alt: "Perbandingan potensi dalam area pilihan", cap: "Perbandingan potensi dalam area pilihan" },
        { src: "assets/proyek/solarroofgis/4.png", alt: "Panduan membaca estimasi", cap: "Panduan membaca estimasi" }
      ]
    },
    {
      id: "TimbangDulu",
      nama: "TimbangDulu",
      singkat: "Estimasi bobot sapi dari foto",
      deskripsi: "Model memperkirakan bobot sapi dari foto samping dan belakang. Saya membandingkan arsitektur model pada dataset BMGF LivestockWeight menggunakan rata-rata selisih absolut antara estimasi dan hasil penimbangan.",
      teknologi: ["Python", "FastAPI","TensorFlow", "MobileNetV2", "EfficientNetB0"],
      tahun: "2026",
      unggulan: true,
      tautan: [],
      gambar: [
        { src: "assets/proyek/timbangdulu/1.png", alt: "Beranda TimbangDulu", cap: "Beranda TimbangDulu" },
        { src: "assets/proyek/timbangdulu/2.png", alt: "Ringkasan data ternak", cap: "Ringkasan data ternak" },
        { src: "assets/proyek/timbangdulu/3.png", alt: "Estimasi bobot beserta foto sapi", cap: "Estimasi bobot beserta foto sapi" }
      ]
    },
    {
      id: "sevta",
      nama: "PT Sevta Nusa Energi",
      singkat: "Situs profil perusahaan",
      deskripsi: "Halaman profil PT Sevta Nusa Energi memperkenalkan layanan perusahaan serta menyediakan informasi lokasi dan kontak.",
      teknologi: ["Tailwind CSS", "JavaScript"],
      tahun: "2024",
      unggulan: true,
      tautan: ["https://sevta.co.id"],
      gambar: [
        { src: "assets/proyek/sevta/1.png", alt: "Beranda PT Sevta Nusa Energi", cap: "Beranda PT Sevta Nusa Energi" },
        { src: "assets/proyek/sevta/2.png", alt: "Layanan perusahaan", cap: "Layanan perusahaan" },
        { src: "assets/proyek/sevta/3.png", alt: "Daftar mitra dan kontak", cap: "Daftar mitra dan kontak" }
      ]
    },
    {
      id: "PT Nasa Evolution Star",
      nama: "PT Nasa Evolution Star",
      singkat: "Katalog kendaraan sewa",
      deskripsi: "Situs profil PT Nasa Evolution Star menampilkan pilihan kendaraan, daftar pelanggan, dan kontak untuk menanyakan ketersediaan armada.",
      teknologi: ["Tailwind CSS", "JavaScript"],
      tahun: "2024",
      unggulan: false,
      tautan: ["https://nasaevolutionstar.sevta.co.id"],
      gambar: [
        { src: "assets/proyek/nes/1.png", alt: "Beranda layanan sewa kendaraan", cap: "Beranda layanan sewa kendaraan" },
        { src: "assets/proyek/nes/2.png", alt: "Katalog kendaraan", cap: "Katalog kendaraan" },
        { src: "assets/proyek/nes/3.png", alt: "Daftar pelanggan", cap: "Daftar pelanggan" },
        { src: "assets/proyek/nes/4.png", alt: "Kontak perusahaan", cap: "Kontak perusahaan" }
      ]
    },
    {
      id: "HuggyBoo",
      nama: "HuggyBoo",
      singkat: "Situs pengenalan merek HuggyBoo",
      deskripsi: "Pengunjung dapat mengenal produk HuggyBoo melalui ilustrasi karakter serta membaca keterangan tentang bahan dan potongan pakaian.",
      teknologi: ["Tailwind CSS", "JavaScript"],
      tahun: "2024",
      unggulan: false,
      tautan: ["https://huggyboo.sevta.co.id"],
      gambar: [
        { src: "assets/proyek/huggyboo/1.png", alt: "Beranda HuggyBoo", cap: "Beranda HuggyBoo" },
        { src: "assets/proyek/huggyboo/2.png", alt: "Informasi bahan dan potongan pakaian", cap: "Informasi bahan dan potongan pakaian" },
        { src: "assets/proyek/huggyboo/3.png", alt: "Navigasi artikel dan penghargaan", cap: "Navigasi artikel dan penghargaan" },
        { src: "assets/proyek/huggyboo/4.png", alt: "Kontak HuggyBoo", cap: "Kontak HuggyBoo" }
      ]
    },
    {
      id: "Game Hari Guru 2021",
      nama: "GUDEMI (Guru di Masa Pandemi)",
      singkat: "Gim untuk Lomba Cipta Game Nasional Hari Guru 2021",
      deskripsi: "Pemain berperan sebagai guru yang mencari sinyal untuk mengajar saat pandemi COVID-19. Gim ini dibuat dengan Construct 3 untuk peringatan Hari Guru 2021.",
      teknologi: ["Construct 3", "Photoshop"],
      tahun: "2021",
      unggulan: true,
      tautan: ["https://rijalllhd.itch.io/gudemi"],
      gambar: [
        { src: "assets/proyek/gudemi/1.png", alt: "Menu utama GUDEMI", cap: "Menu utama GUDEMI" },
        { src: "assets/proyek/gudemi/2.png", alt: "Pemilihan karakter dan petunjuk kontrol", cap: "Pemilihan karakter dan petunjuk kontrol" },
        { src: "assets/proyek/gudemi/3.png", alt: "Permainan mencari sinyal", cap: "Permainan mencari sinyal" },
        { src: "assets/proyek/gudemi/4.png", alt: "Layar setelah menyelesaikan permainan", cap: "Layar setelah menyelesaikan permainan" }
      ]
    },
    {
      id: "iot-dashboard",
      nama: "Dasbor Monitoring SKARP IoT",
      singkat: "Pemantauan kondisi kandang",
      deskripsi: "ESP32 mengirim pembacaan sensor ke Firebase Realtime Database. Dasbor menampilkan suhu, kelembapan, dan kadar gas dari waktu ke waktu serta mengirim peringatan WhatsApp saat nilai melewati ambang batas.",
      teknologi: ["Laravel 11", "Firebase", "Chart.js", "Fonnte"],
      tahun: "2026",
      unggulan: false,
      tautan: ["https://kandang-kariyana.web.id/"],
      gambar: [
        { src: "assets/proyek/skarp/1.png", alt: "Ringkasan pembacaan sensor", cap: "Ringkasan pembacaan sensor" },
        { src: "assets/proyek/skarp/2.png", alt: "Grafik perubahan nilai sensor", cap: "Grafik perubahan nilai sensor" },
        { src: "assets/proyek/skarp/3.png", alt: "Riwayat pembacaan sensor", cap: "Riwayat pembacaan sensor" }
      ]
    },
    {
      id: "gudang-sevta",
      nama: "Gudang Sevta",
      singkat: "Pencatatan persediaan gudang",
      deskripsi: "Aplikasi ini membantu petugas gudang Sevta mencari barang, mencetak kode batang, dan memeriksa stok dalam rentang tanggal tertentu.",
      teknologi: ["Laravel", "Blade", "Tailwind CSS", "Chart.js"],
      tahun: "2024",
      unggulan: true,
      tautan: ["http://gudang.sevta.co.id/"],
      gambar: [
        { src: "assets/proyek/gudangsevta/1.png", alt: "Ringkasan persediaan gudang", cap: "Ringkasan persediaan gudang" },
        { src: "assets/proyek/gudangsevta/2.png", alt: "Daftar barang dan kode batang", cap: "Daftar barang dan kode batang" },
        { src: "assets/proyek/gudangsevta/3.png", alt: "Laporan stok per periode", cap: "Laporan stok per periode" }
      ]
    },
    {
      id: "PKM-Archive",
      nama: "PKM-Archive",
      singkat: "Arsip judul Program Kreativitas Mahasiswa",
      deskripsi: "Mahasiswa dapat menelusuri judul PKM periode 2017–2026, menyaringnya menurut tahun dan skema, lalu menggunakan arsip tersebut sebagai referensi untuk menyusun usulan.",
      teknologi: ["HTML", "CSS", "JavaScript"],
      tahun: "2026",
      unggulan: true,
      tautan: ["http://pkmarchiveipb.vercel.app"],
      gambar: [
        { src: "assets/proyek/pkm-archive/1.png", alt: "Beranda penelusuran PKM", cap: "Beranda penelusuran PKM" },
        { src: "assets/proyek/pkm-archive/2.png", alt: "Dasbor arsip PKM", cap: "Dasbor arsip PKM" },
        { src: "assets/proyek/pkm-archive/3.png", alt: "Pencarian judul dengan filter tahun dan skema", cap: "Pencarian judul dengan filter tahun dan skema" }
      ]
    },
    {
      id: "PoliGigi",
      nama: "PoliGigi",
      singkat: "Pemesanan layanan poli gigi",
      deskripsi: "Proyek praktik kerja lapangan untuk mencatat pemesanan layanan poli gigi secara daring serta membantu pengelola mencari data pemesanan dan menyusun laporan.",
      teknologi: ["Laravel", "MySQL", "PHP"],
      tahun: "2023",
      unggulan: false,
      tautan: [],
      gambar: []
    }
  ],

  // Setiap studi kasus memuat ringkasan, masalah, solusi, dan layar prototipe.
  uiux: [
    {
      id: "Gempita",
      nama: "Gempita",
      jenis: "Aplikasi mobile",
      peran: "UI/UX designer",
      alat: ["Figma"],
      ringkasan: "Prototipe aplikasi untuk mencari kelas daring berdasarkan topik, pengajar, dan biaya.",
      masalah: "Sebelum memesan, calon peserta perlu mengetahui apa yang dipelajari, siapa pengajarnya, dan apakah biaya kelas sesuai dengan anggaran mereka.",
      solusi: "Beranda mengelompokkan kelas menurut topik. Di halaman detail, peserta dapat membaca materi, melihat pengajar dan harga, lalu memesan kelas.",
      prototipe: "https://www.figma.com/proto/SUGKi2SVD7Q8KaCtPwwL3i/GEMPITA?node-id=4-2317&t=ZxTJxpDyAfXKZ989-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2",
      layar: [
        { src: "assets/uiux/gempita/1.png", alt: "Logo Gempita", w: 393, h: 852 },
        { src: "assets/uiux/gempita/2.png", alt: "Pengenalan kelas daring", w: 393, h: 852 },
        { src: "assets/uiux/gempita/3.png", alt: "Pengenalan pengajar", w: 393, h: 852 },
        { src: "assets/uiux/gempita/4.png", alt: "Informasi keterjangkauan kelas", w: 393, h: 852 },
        { src: "assets/uiux/gempita/5.png", alt: "Pencarian kelas dan kategori", w: 393, h: 852 },
        { src: "assets/uiux/gempita/6.png", alt: "Daftar voucher", w: 393, h: 852 },
        { src: "assets/uiux/gempita/7.png", alt: "Aktivitas belajar", w: 393, h: 852 },
        { src: "assets/uiux/gempita/8.png", alt: "Percakapan dengan pengajar", w: 393, h: 852 },
        { src: "assets/uiux/gempita/9.png", alt: "Profil peserta", w: 393, h: 852 },
        { src: "assets/uiux/gempita/10.png", alt: "Materi, pengajar, dan biaya kelas", w: 393, h: 852 }
      ]
    },
    {
      id: "Simpelpay",
      nama: "Simpelpay",
      jenis: "Aplikasi mobile",
      peran: "UI/UX designer",
      alat: ["Figma"],
      ringkasan: "Prototipe aplikasi keuangan seluler untuk memeriksa saldo, melihat transaksi, dan mengirim uang.",
      masalah: "Saat ingin mengecek uang masuk atau mengirim uang, pengguna perlu menemukan saldo, riwayat transaksi, dan penerima tanpa menelusuri banyak menu.",
      solusi: "Beranda menempatkan saldo, transaksi terakhir, dan tombol transfer dalam satu layar. Saat transfer, pengguna memilih penerima lalu memeriksa nominal sebelum mengirim.",
      prototipe: "https://www.figma.com/proto/xxB8EvYk00rZgtUMcjIaRH/Kami-Bocil-Pembaik-Simpelpay?node-id=4-2&p=f&t=55GPwWvf93C7fwKU-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A2",
      layar: [
        { src: "assets/uiux/simpelpay/1.png", alt: "Logo Simpelpay", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/2.png", alt: "Sambutan untuk pengguna", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/3.png", alt: "Pengenalan fitur utama", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/4.png", alt: "Pengenalan keamanan akun", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/5.png", alt: "Saldo dan transaksi terakhir", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/6.png", alt: "Pengaturan akun", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/7.png", alt: "Pilihan penerima transfer", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/8.png", alt: "Rincian transfer bank", w: 360, h: 640 },
        { src: "assets/uiux/simpelpay/9.png", alt: "Target tabungan", w: 360, h: 640 }
      ]
    }
  ]
};
