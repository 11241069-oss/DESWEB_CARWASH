<template>
  <section class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-gradient-to-r from-blue-900 via-blue-800 to-sky-600 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
      <div class="space-y-2 text-center lg:text-left">
        <h2 class="text-2xl sm:text-3xl font-extrabold">Siap Membuat Mobil Anda Berkilau Lagi?</h2>
        <p class="text-blue-100 text-sm sm:text-base">
          Booking jadwal sekarang dan dapatkan prioritas masuk bay tanpa menunggu antrean panjang!
        </p>
      </div>
      <RouterLink
        to="/reservasi"
        class="bg-sky-400 hover:bg-sky-300 text-blue-950 font-extrabold px-7 py-4 rounded-2xl shadow-lg transition shrink-0 flex items-center gap-2"
      >
        <i class="fa-solid fa-bolt"></i> Booking Jadwal Sekarang
      </RouterLink>
    </div>
  </section>
</template>