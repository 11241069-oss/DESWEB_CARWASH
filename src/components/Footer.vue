<template>
  <footer class="bg-blue-950 text-blue-200 border-t border-blue-900 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center gap-2.5 mb-3">
            <div class="w-9 h-9 rounded-lg bg-sky-500 flex items-center justify-center text-white">
              <i class="fa-solid fa-water"></i>
            </div>
            <span class="font-extrabold text-xl text-white">Aqua<span class="text-sky-400">Spark</span></span>
          </div>
          <p class="text-sm text-blue-300 leading-relaxed">
            Layanan cuci mobil hidrolik & detailing modern dengan teknologi busa salju pH-netral. Kilau maksimal, aman untuk seluruh jenis cat kendaraan.
          </p>
        </div>

        <div>
          <h4 class="text-white font-bold mb-3">Navigasi Cepat</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/" class="hover:text-sky-400 transition">Beranda</RouterLink></li>
            <li><RouterLink to="/layanan" class="hover:text-sky-400 transition">Paket & Harga</RouterLink></li>
            <li><RouterLink to="/reservasi" class="hover:text-sky-400 transition">Reservasi Online</RouterLink></li>
            <li><RouterLink to="/tentang-kami" class="hover:text-sky-400 transition">Tentang Kami</RouterLink></li>
            <li><RouterLink to="/kontak" class="hover:text-sky-400 transition">Kontak</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-bold mb-3">Jam Operasional & Lokasi</h4>
          <ul class="space-y-2 text-sm text-blue-300">
            <li class="flex items-center gap-2">
              <i class="fa-regular fa-clock text-sky-400"></i> Senin - Jumat: 08.00 - 21.00 WITA
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-regular fa-clock text-sky-400"></i> Sabtu - Minggu: 07.30 - 22.00 WITA
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-location-dot text-sky-400 mt-1"></i>
              <span>Jl. Soekarno-Hatta Km. 15, Karang Joang (Kawasan ITK), Balikpapan Utara</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-blue-900 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-400 gap-4">
        <p>&copy; 2026 AquaSpark CarWash Balikpapan. Seluruh hak cipta dilindungi.</p>
        <div class="flex gap-4 text-lg">
          <a
            href="https://www.instagram.com/bts.bighitofficial/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-sky-400 transition"
            title="Instagram BTS Official"
          >
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a
            href="https://www.tiktok.com/@bts_official_bighit"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-sky-400 transition"
            title="TikTok BTS Official"
          >
            <i class="fa-brands fa-tiktok"></i>
          </a>
          <a
            href="https://www.youtube.com/@BTS"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-sky-400 transition"
            title="YouTube BANGTANTV"
          >
            <i class="fa-brands fa-youtube"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>