# AquaSpark CarWash — Aplikasi Web Reservasi Cuci Mobil

**AquaSpark CarWash** adalah aplikasi web modern berbasis **Vue 3** dan **Tailwind CSS** yang dirancang untuk memudahkan pelanggan melakukan pemesanan jadwal cuci mobil secara *online*, menghitung estimasi biaya otomatis, melakukan simulasi pembayaran, hingga memantau status pencucian kendaraan secara *real-time*.

---

## Fitur Utama

- **Katalog Paket & Add-Ons Layanan**  
  Menampilkan pilihan paket pencucian (*Express Foam Wash*, *Aqua Hydro Shield*, dan *Deep Ocean Detailing*) beserta layanan tambahan seperti *Fogging Antibakteri* dan *Pembersih Jamur Kaca*.
- **Deteksi Ukuran & Jenis Mobil Otomatis**  
  Sistem secara otomatis mengenali kategori ukuran kendaraan (*City Car / Hatchback*, *Sedan / Sport / Compact SUV*, hingga *Big SUV / MPV*) berdasarkan tipe mobil yang diketik pelanggan untuk menghitung penyesuaian tarif secara akurat.
- **Jadwal Operasional Dinamis (Zona Waktu WITA)**  
  Pilihan jam reservasi menyesuaikan hari yang dipilih pelanggan:
  - **Senin – Jumat:** `08.00 – 21.00 WITA`
  - **Sabtu – Minggu:** `07.30 – 22.00 WITA`
- **AquaPay Checkout (Mode Sandbox)**  
  Simulasi alur pembayaran instan tanpa memerlukan database atau backend tambahan, mendukung metode **QRIS**, **Virtual Account** (BCA, Mandiri, BRI), **E-Wallet** (GoPay / DANA), serta opsi **Bayar di Lokasi (COD)**.
- **Autentikasi & Dashboard Pelanggan**  
  Halaman masuk dan pendaftaran yang bersih dilengkapi **Dashboard Pelanggan** untuk mengelola data profil kendaraan, memantau progres pencucian, melihat status pembayaran, serta membatalkan jadwal reservasi.
- **Desain Responsif (Mobile & Desktop)**  
  Antarmuka adaptif dengan navigasi ringkas pada perangkat seluler maupun layar desktop.

---

## Teknologi yang Digunakan

- **Framework:** [Vue 3](https://vuejs.org/) (`<script setup>` Composition API)
- **Build Tool:** [Vite](https://vite.dev/)
- **Routing:** [Vue Router](https://router.vuejs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Penyimpanan Data:** Browser `localStorage` (untuk simulasi sesi login, data profil, dan riwayat transaksi)

---

## Palet Warna Desain

| Peran Warna | Nama | Kode HEX |
| :--- | :--- | :--- |
| Primary | Deep Navy Blue | `#172554` |
| Secondary | Electric Royal Blue | `#2563eb` |
| Accent | Fresh Sky Blue | `#38bdf8` |
| Background | Soft Ice Slate | `#f8fafc` |

---

## Cara Menjalankan Proyek

1. **Masuk ke direktori proyek**
   ```sh
   cd desweb_carwash
   ```

2. **Instal seluruh dependensi**
   ```sh
   npm install
   ```

3. **Jalankan server pengembangan (*development*)**
   ```sh
   npm run dev
   ```

4. **Build untuk produksi (*production*)**
   ```sh
   npm run build
   ```

---

## Akun Demo Pelanggan

Untuk menguji fitur reservasi dan dashboard tanpa mendaftar akun baru, gunakan kredensial berikut pada halaman **Login**:

- **Email:** `user@aquaspark.id`
- **Kata Sandi:** `user123`