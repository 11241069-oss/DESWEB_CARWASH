<script setup>
import { ref } from 'vue'

const email = ref('')
const newPassword = ref('')
const statusMsg = ref('')
const isSuccess = ref(false)

const handleReset = () => {
  const users = JSON.parse(localStorage.getItem('aquaspark_users') || '[]')
  const index = users.findIndex((u) => u.email === email.value)

  if (index === -1) {
    isSuccess.value = false
    statusMsg.value = 'Email tidak ditemukan. Pastikan email sudah pernah didaftarkan di halaman Register.'
    return
  }

  users[index].password = newPassword.value
  localStorage.setItem('aquaspark_users', JSON.stringify(users))

  isSuccess.value = true
  statusMsg.value = 'Password berhasil diperbarui! Silakan login menggunakan password baru Anda.'
  email.value = ''
  newPassword.value = ''
}
</script>

<template>
  <div class="min-h-[75vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-blue-100">
      <div class="text-center mb-6">
        <div class="w-12 h-12 rounded-2xl bg-sky-100 text-blue-700 flex items-center justify-center text-xl mx-auto mb-3">
          <i class="fa-solid fa-key"></i>
        </div>
        <h1 class="text-2xl font-extrabold text-blue-950">Reset Password</h1>
        <p class="text-xs text-slate-500 mt-1">Masukkan email terdaftar dan buat password baru</p>
      </div>

      <div
        v-if="statusMsg"
        class="mb-4 p-3 rounded-xl border text-xs font-semibold"
        :class="isSuccess ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-600'"
      >
        {{ statusMsg }}
      </div>

      <form @submit.prevent="handleReset" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Email Terdaftar</label>
          <input v-model="email" type="email" required placeholder="nama@email.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Password Baru</label>
          <input v-model="newPassword" type="password" required minlength="4" placeholder="Masukkan password baru" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition shadow-md">
          Simpan Password Baru
        </button>
      </form>

      <p class="text-center text-xs text-slate-500 mt-6">
        <RouterLink to="/login" class="text-sky-600 font-bold hover:underline">
          <i class="fa-solid fa-arrow-left mr-1"></i> Kembali ke halaman Login
        </RouterLink>
      </p>
    </div>
  </div>
</template>