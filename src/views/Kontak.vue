<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

const sendMessage = () => {
  sent.value = true
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="text-center max-w-2xl mx-auto mb-12">
      <span class="text-sky-600 font-bold text-sm uppercase tracking-wider">Hubungi Kami</span>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1">Ada Pertanyaan atau Saran?</h1>
      <p class="text-slate-600 mt-2">Tim AquaSpark Balikpapan siap membantu Anda setiap hari.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Info Kontak -->
      <div class="bg-blue-950 text-white p-8 rounded-3xl space-y-6">
        <h3 class="text-xl font-bold text-sky-400">Informasi Workshop</h3>
        <div class="space-y-4 text-sm text-blue-100">
          <div class="flex items-start gap-3">
            <i class="fa-solid fa-location-dot text-sky-400 text-lg mt-1"></i>
            <div>
              <p class="font-bold text-white">Alamat Utama</p>
              <p>Jl. Soekarno-Hatta Km. 15, Karang Joang (Kawasan ITK), Balikpapan Utara, Kalimantan Timur</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <i class="fa-brands fa-whatsapp text-sky-400 text-lg mt-1"></i>
            <div>
              <p class="font-bold text-white">WhatsApp Customer Service</p>
              <p>+62 812-8899-2026</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <i class="fa-solid fa-envelope text-sky-400 text-lg mt-1"></i>
            <div>
              <p class="font-bold text-white">Email Resmi</p>
              <p>halo@aquasparkcarwash.id</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Form Kontak -->
      <form @submit.prevent="sendMessage" class="bg-white p-8 rounded-3xl shadow-md border border-blue-100 space-y-4">
        <div v-if="sent" class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
          <i class="fa-solid fa-circle-check mr-1"></i> Pesan Anda berhasil dikirim! Kami akan segera membalasnya.
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1">Nama Lengkap</label>
          <input v-model="name" type="text" required placeholder="Nama Anda" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1">Alamat Email</label>
          <input v-model="email" type="email" required placeholder="email@contoh.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1">Pesan</label>
          <textarea v-model="message" rows="4" required placeholder="Tulis pesan atau pertanyaan Anda..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"></textarea>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition">
          Kirim Pesan <i class="fa-solid fa-paper-plane ml-1"></i>
        </button>
      </form>
    </div>
  </div>
</template>