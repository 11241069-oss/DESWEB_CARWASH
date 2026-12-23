<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const route = useRoute()
const { currentUser, logout } = useAuth()
const isMobileOpen = ref(false)

const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Layanan', path: '/layanan' },
  { name: 'Reservasi', path: '/reservasi' },
  { name: 'Tentang Kami', path: '/tentang-kami' },
  { name: 'Kontak', path: '/kontak' }
]

const handleLogout = () => {
  logout()
  isMobileOpen.value = false
  router.push('/login')
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-blue-950/95 backdrop-blur-md text-white shadow-lg border-b border-blue-800/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo Brand -->
        <RouterLink to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 p-1.5 flex items-center justify-center shadow-md group-hover:scale-105 transition">
            <img src="/car-wash.png" alt="Logo AquaSpark" class="w-full h-full object-contain brightness-0 invert" />
          </div>
          <div class="leading-tight">
            <span class="font-extrabold text-xl tracking-tight text-white">Aqua<span class="text-sky-400">Spark</span></span>
            <p class="text-[10px] uppercase tracking-widest text-blue-300 font-medium">Premium CarWash</p>
          </div>
        </RouterLink>

        <!-- Menu Desktop (Minimalis Tanpa Ikon) -->
        <nav class="hidden md:flex items-center gap-1.5">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-4 py-2 rounded-lg text-sm font-medium transition"
            :class="route.path === link.path
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-blue-100 hover:bg-blue-900 hover:text-white'"
          >
            {{ link.name }}
          </RouterLink>
        </nav>

        <!-- Area Auth Desktop -->
        <div class="hidden md:flex items-center gap-3">
          <template v-if="currentUser">
            <RouterLink
              to="/dashboard"
              class="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 border border-blue-700 text-sm font-medium transition"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{{ currentUser.name.split(' ')[0] }}</span>
            </RouterLink>
            <button
              @click="handleLogout"
              class="px-3 py-2 rounded-lg text-sm text-rose-300 hover:bg-rose-950/60 hover:text-rose-200 transition cursor-pointer"
              title="Keluar Akun"
            >
              Keluar
            </button>
          </template>

          <template v-else>
            <RouterLink
              to="/login"
              class="px-4 py-2 rounded-lg text-sm font-medium text-blue-100 hover:text-white transition"
            >
              Masuk
            </RouterLink>
            <RouterLink
              to="/register"
              class="px-4 py-2 rounded-lg text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-blue-950 shadow-md transition"
            >
              Daftar
            </RouterLink>
          </template>
        </div>

        <!-- Tombol Hamburger Mobile -->
        <button
          @click="isMobileOpen = !isMobileOpen"
          class="md:hidden p-2 rounded-lg text-blue-200 hover:bg-blue-900 hover:text-white"
          aria-label="Toggle Menu"
        >
          <i :class="isMobileOpen ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-xl'"></i>
        </button>
      </div>
    </div>

    <!-- Dropdown Mobile -->
    <div v-if="isMobileOpen" class="md:hidden bg-blue-900 border-t border-blue-800 px-4 pt-3 pb-5 space-y-2">
      <RouterLink
        v-for="link in navLinks"
        :key="link.path"
        :to="link.path"
        @click="isMobileOpen = false"
        class="block px-3 py-2.5 rounded-lg text-sm font-medium"
        :class="route.path === link.path ? 'bg-sky-500 text-white' : 'text-blue-100 hover:bg-blue-800'"
      >
        {{ link.name }}
      </RouterLink>

      <div class="pt-3 border-t border-blue-800 flex flex-col gap-2">
        <template v-if="currentUser">
          <RouterLink
            to="/dashboard"
            @click="isMobileOpen = false"
            class="px-3 py-2.5 rounded-lg bg-blue-950 text-sky-300 text-sm font-semibold text-center"
          >
            Dashboard Saya
          </RouterLink>
          <button
            @click="handleLogout"
            class="px-3 py-2 rounded-lg bg-rose-600/20 text-rose-300 text-sm font-medium"
          >
            Keluar Akun
          </button>
        </template>
        <template v-else>
          <RouterLink
            to="/login"
            @click="isMobileOpen = false"
            class="px-3 py-2.5 rounded-lg border border-blue-700 text-center text-sm font-medium"
          >
            Masuk Akun
          </RouterLink>
          <RouterLink
            to="/register"
            @click="isMobileOpen = false"
            class="px-3 py-2.5 rounded-lg bg-sky-500 text-blue-950 text-center text-sm font-bold"
          >
            Daftar Baru
          </RouterLink>
        </template>
      </div>
    </div>
  </header>
</template>