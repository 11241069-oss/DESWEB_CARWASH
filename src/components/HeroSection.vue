<script setup>
import { ref, onMounted } from 'vue'

const activeQueue = ref(1)
const maxBays = 4

onMounted(() => {
  const bookings = JSON.parse(localStorage.getItem('aquaspark_bookings') || '[]')
  const ongoing = bookings.filter((b) => b.status !== 'Selesai').length
  activeQueue.value = ongoing
})
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-sky-700 text-white">
    <div class="absolute -top-24 -right-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Kiri: Teks Utama & Tombol Bersih Tanpa Ikon -->
        <div class="space-y-6">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/20 border border-sky-300/30 text-sky-200 text-xs font-semibold">
            <img src="/sparkle.png" alt="" class="w-3.5 h-3.5 brightness-0 invert" />
            Teknologi Snow Foam & Hydrophobic Shield
          </span>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Kilau Maksimal <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-200">
              Tanpa Antre Lama.
            </span>
          </h1>

          <p class="text-blue-100 text-base sm:text-lg max-w-xl leading-relaxed">
            Rawat mobil kesayangan Anda dengan standar detailing profesional di Balikpapan. Pesan jadwal secara online, pantau progres pencucian, dan nikmati ruang tunggu nyaman.
          </p>

          <div class="flex flex-wrap gap-4 pt-2">
            <RouterLink
              to="/reservasi"
              class="bg-sky-400 hover:bg-sky-300 text-blue-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-sky-500/30 transition"
            >
              Reservasi Sekarang
            </RouterLink>
            <RouterLink
              to="/layanan"
              class="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-8 py-3.5 rounded-xl transition"
            >
              Lihat Paket Layanan
            </RouterLink>
          </div>
        </div>

        <!-- Kanan: Kartu Status Live dengan Ikon Flaticon -->
        <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div class="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
            <div class="flex items-center gap-3.5">
              <div class="w-12 h-12 rounded-2xl bg-sky-400 p-2.5 flex items-center justify-center shadow-md">
                <img src="/car.png" alt="Workshop" class="w-full h-full object-contain" />
              </div>
              <div>
                <p class="text-xs text-sky-200 uppercase font-semibold tracking-wider">Status Workshop Saat Ini</p>
                <p class="font-bold text-white text-lg">
                  {{ activeQueue < maxBays ? 'Buka & Siap Melayani' : 'Antrean Penuh' }}
                </p>
              </div>
            </div>
            <span class="px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> LIVE
            </span>
          </div>

          <div class="grid grid-cols-2 gap-4 text-sm">
            <div class="bg-blue-950/50 p-4 rounded-2xl border border-white/10 hover:border-sky-400/50 transition">
              <div class="w-9 h-9 rounded-xl bg-sky-400/20 p-2 mb-3 flex items-center justify-center">
                <img src="/rapid.png" alt="Slot" class="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p class="font-bold text-white text-xl">{{ activeQueue }} / {{ maxBays }} Bay</p>
              <p class="text-blue-200 text-xs mt-0.5">Slot Hidrolik Terisi</p>
            </div>

            <div class="bg-blue-950/50 p-4 rounded-2xl border border-white/10 hover:border-sky-400/50 transition">
              <div class="w-9 h-9 rounded-xl bg-sky-400/20 p-2 mb-3 flex items-center justify-center">
                <img src="/water-droplet.png" alt="pH Netral" class="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p class="font-bold text-white text-xl">pH 7.0</p>
              <p class="text-blue-200 text-xs mt-0.5">Shampoo Netral Aman Cat</p>
            </div>

            <div class="bg-blue-950/50 p-4 rounded-2xl border border-white/10 hover:border-sky-400/50 transition">
              <div class="w-9 h-9 rounded-xl bg-sky-400/20 p-2 mb-3 flex items-center justify-center">
                <img src="/area.png" alt="Lounge" class="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p class="font-bold text-white text-xl">VIP Lounge</p>
              <p class="text-blue-200 text-xs mt-0.5">AC, Wi-Fi & Kopi Gratis</p>
            </div>

            <div class="bg-blue-950/50 p-4 rounded-2xl border border-white/10 hover:border-sky-400/50 transition">
              <div class="w-9 h-9 rounded-xl bg-amber-400/20 p-2 mb-3 flex items-center justify-center">
                <img src="/achievement.png" alt="Rating" class="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p class="font-bold text-white text-xl">4.9 / 5.0</p>
              <p class="text-blue-200 text-xs mt-0.5">Kepuasan Pelanggan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>