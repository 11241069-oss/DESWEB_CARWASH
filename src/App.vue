<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

const route = useRoute()

// Sembunyikan Navbar & Footer di halaman Login (tambahkan '/register' jika perlu)
const hideLayout = computed(() => ['/login'].includes(route.path))
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar v-if="!hideLayout" />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer v-if="!hideLayout" />
  </div>
</template>