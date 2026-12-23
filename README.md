# 🚗 AquaSpark CarWash — Website Informasi & Reservasi Layanan Car Wash

Repositori ini dibuat untuk memenuhi **Tugas Akhir Mata Kuliah Desain Web (Desweb)** serta evaluasi **10 Prinsip Heuristik Nielsen** (Interaksi Manusia dan Komputer) di **Institut Teknologi Kalimantan (ITK)**.

**AquaSpark CarWash** adalah aplikasi web *Single Page Application* (SPA) untuk menampilkan informasi layanan cuci mobil, estimasi biaya berdasarkan kategori kendaraan, simulasi reservasi & pembayaran (*AquaPay Checkout*), serta pengelolaan akun dan riwayat pesanan pelanggan berbasis `localStorage`.

> **Live Demo:** `https://aquaspark-carwash.freehosting.dev`

---

## ✨ Fitur Utama

### 👤 Sisi Pelanggan & Reservasi
- **Beranda & Status Workshop:** Informasi *hero*, indikator status operasional/slot bay, alur layanan (*How It Works*), keunggulan, dan *call-to-action* reservasi.
- **Katalog Layanan Interaktif:** Daftar paket cuci (*Express Foam Wash*, *Aqua Hydro Shield*, *Deep Ocean Detailing*) dengan perpindahan kartu interaktif (`ServicesSection`) dan tautan langsung ke reservasi.
- **Reservasi Cerdas:** Input nama, plat nomor, deteksi otomatis kategori ukuran kendaraan dari tipe/model mobil (dengan opsi koreksi manual), penyesuaian jadwal hari kerja/akhir pekan (WITA), serta paket & *add-on*.
- **Simulasi Pembayaran (*AquaPay Checkout*):** Pilihan metode pembayaran (QRIS, Virtual Account dengan tombol salin, E-Wallet, atau bayar di kasir).
- **Akun & Dashboard Pelanggan:** Registrasi (bonus awal poin), login (termasuk pengisian cepat akun demo), *reset password*, edit profil, pemantauan status/riwayat reservasi, serta pembatalan pesanan yang masih *Terjadwal* / *Menunggu Pembayaran*.

### 📊 Evaluasi & Kepatuhan Desain
- Dirancang dan diuji menggunakan **10 Prinsip Heuristik Nielsen** (visibilitas status sistem, konsistensi navigasi, pencegahan kesalahan input, *auto-fill/auto-detect*, kontrol pengguna, hingga dokumentasi alur).

---

## 🛠️ Teknologi yang Digunakan
- **Framework & Build Tool:** Vue 3, Vite
- **Routing:** Vue Router
- **Styling & Animasi:** Tailwind CSS, GSAP (`ScrollTrigger`), CSS transitions
- **Penyimpanan Data (Client-Side):** `localStorage`
- **Hosting:** InfinityFree

---

## 📁 Struktur Proyek (Ringkas)

~~~text
├── public/                 # Aset gambar/ikon (.png, favicon)
├── src/
│   ├── assets/             # Style global
│   ├── components/         # Navbar, Footer, Hero, ServicesSection, dll.
│   ├── composables/        # Logika autentikasi & state (useAuth.js)
│   ├── router/             # Konfigurasi rute Vue Router
│   └── views/              # Home, Layanan, Reservasi, Login, Register, Dashboard, dll.
├── index.html
├── package.json
└── vite.config.js
~~~

## 🚀 Quick Start

> **Requirements:** Node.js (LTS) and Git.

| Environment | Command |
| :--- | :--- |
| **macOS / Linux / Git Bash** | `git clone https://github.com/11241069-oss/DESWEB_CARWASH.git && cd DESWEB_CARWASH && npm install && npm run dev` |
| **Windows PowerShell** | `git clone https://github.com/11241069-oss/DESWEB_CARWASH.git; cd DESWEB_CARWASH; npm install; npm run dev` |

### Production Build (`dist/`)

~~~bash
npm run build
~~~

---

## 🌐 Deployment (InfinityFree)
1. Jalankan `npm run build` untuk menghasilkan folder `dist/`.
2. Unggah seluruh isi di dalam `dist/` (termasuk `index.html`, `assets/`, dan aset dari `public/`) ke direktori `htdocs` di hosting.
3. Lakukan *hard refresh* (`Ctrl + F5`) saat mengecek perubahan tampilan.
