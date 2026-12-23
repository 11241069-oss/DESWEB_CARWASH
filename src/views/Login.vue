<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMsg = ref('')

const handleLogin = () => {
  errorMsg.value = ''
  const result = login(email.value, password.value)
  if (result.success) {
    router.push('/dashboard')
  } else {
    errorMsg.value = result.message
  }
}

const fillDemo = (demoEmail, demoPass) => {
  email.value = demoEmail
  password.value = demoPass
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-slate-50">
    <div class="max-w-md w-full bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
      <div class="text-center mb-6">
        <div class="w-14 h-14 rounded-2xl bg-blue-950 p-2.5 flex items-center justify-center mx-auto mb-3 shadow-md">
          <img src="/car-wash.png" alt="Logo" class="w-full h-full object-contain brightness-0 invert" />
        </div>
        <h1 class="text-2xl font-extrabold text-blue-950">Masuk ke AquaSpark</h1>
        <p class="text-xs text-slate-500 mt-1">Masuk untuk mengelola jadwal reservasi dan riwayat cuci mobil Anda.</p>
      </div>

      <div v-if="errorMsg" class="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
        {{ errorMsg }}
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Email Akun</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="nama@email.com"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kata Sandi</label>
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              placeholder="Masukkan kata sandi"
              class="w-full pl-4 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              :title="showPassword ? 'Sembunyikan Sandi' : 'Lihat Sandi'"
            >
              <img
                :src="showPassword ? '/hide.png' : '/view.png'"
                alt="Toggle Password"
                class="w-5 h-5 object-contain opacity-70 hover:opacity-100"
              />
            </button>
          </div>
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-sm shadow-md transition cursor-pointer"
        >
          Masuk Sekarang
        </button>
      </form>

      <div class="mt-6 pt-5 border-t border-slate-100">
        <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center mb-3">
          Akun Demo Pelanggan
        </p>
        <button
          type="button"
          @click="fillDemo('user@aquaspark.id', 'user123')"
          class="w-full p-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-blue-900 font-semibold transition cursor-pointer flex items-center justify-between text-xs"
        >
          <span>user@aquaspark.id</span>
          <span class="text-[10px] text-sky-600 font-bold uppercase">Isi Otomatis</span>
        </button>
      </div>

      <p class="text-center text-xs text-slate-500 mt-6">
        Belum punya akun?
        <RouterLink to="/register" class="text-blue-600 font-bold hover:underline">Daftar Gratis</RouterLink>
      </p>

      <div class="text-center mt-3">
        <RouterLink to="/" class="inline-block text-xs text-slate-400 hover:text-blue-600 transition">
          ← Kembali ke Beranda
        </RouterLink>
      </div>
    </div>
  </div>
</template>