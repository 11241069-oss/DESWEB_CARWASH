<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const name = ref('')
const email = ref('')
const phone = ref('')
const defaultCar = ref('')
const defaultPlate = ref('')
const password = ref('')
const errorMsg = ref('')

const handleRegister = () => {
  const users = JSON.parse(localStorage.getItem('aquaspark_users') || '[]')
  if (users.some((u) => u.email === email.value) || email.value === 'admin@aquaspark.id') {
    errorMsg.value = 'Email sudah digunakan! Silakan masuk atau gunakan email lain.'
    return
  }

  const newUser = {
    name: name.value,
    email: email.value,
    phone: phone.value || '0812-0000-0000',
    car: defaultCar.value || 'Belum diisi',
    plate: defaultPlate.value.toUpperCase() || '-',
    password: password.value,
    role: 'customer',
    points: 50 // Bonus poin member baru
  }

  users.push(newUser)
  localStorage.setItem('aquaspark_users', JSON.stringify(users))
  localStorage.setItem('aquaspark_current_user', JSON.stringify(newUser))

  router.push('/dashboard')
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-lg w-full bg-white p-8 rounded-3xl shadow-xl border border-blue-100">
      <div class="text-center mb-6">
        <div class="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center text-xl mx-auto mb-3">
          <i class="fa-solid fa-user-plus"></i>
        </div>
        <h1 class="text-2xl font-extrabold text-blue-950">Registrasi Member Baru</h1>
        <p class="text-xs text-slate-500 mt-1">Daftar gratis & dapatkan 50 AquaPoints pertama Anda</p>
      </div>

      <div v-if="errorMsg" class="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold">
        {{ errorMsg }}
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
            <input v-model="name" type="text" required placeholder="Contoh: Rina Putri" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp *</label>
            <input v-model="phone" type="tel" required placeholder="08123456789" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Alamat Email *</label>
          <input v-model="email" type="email" required placeholder="rina@email.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tipe Mobil (Opsional)</label>
            <input v-model="defaultCar" type="text" placeholder="Contoh: Honda Brio Biru" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Plat Nomor (Opsional)</label>
            <input v-model="defaultPlate" type="text" placeholder="B 1234 ABC" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm uppercase focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Password *</label>
          <input v-model="password" type="password" required minlength="4" placeholder="Minimal 4 karakter" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition shadow-md">
          Daftar Akun Sekarang
        </button>
      </form>

      <p class="text-center text-xs text-slate-500 mt-6">
        Sudah punya akun?
        <RouterLink to="/login" class="text-sky-600 font-bold hover:underline">Masuk di sini</RouterLink>
      </p>
    </div>
  </div>
</template>