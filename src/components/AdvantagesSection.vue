<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
const titleWords = ['Kenapa', 'Memilih', 'AquaSpark?']
let ctx = null

const advantages = [
  {
    icon: '/foam-gun.png',
    title: 'Snow Foam pH-Netral',
    desc: 'Mengangkat kotoran membandel tanpa mengikis lapisan pernis atau coating mobil Anda.'
  },
  {
    icon: '/car-polish.png',
    title: 'Kain Microfiber Terpisah',
    desc: 'Beda kain untuk bodi atas, kaca, dan velg demi mencegah baret halus (swirl mark).'
  },
  {
    icon: '/check.png',
    title: 'Booking & Dashboard Akun',
    desc: 'Jadwalkan kedatangan kapan saja dan pantau riwayat reservasi langsung di akun Anda.'
  }
]

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.word-item', {
      y: 35,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%'
      }
    })
  }, sectionRef.value)
})

onUnmounted(() => ctx && ctx.revert())
</script>

<template>
  <section ref="sectionRef" class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="text-sky-600 font-bold text-sm uppercase tracking-wider">Keunggulan Kami</span>
        <h2 class="text-3xl font-extrabold text-blue-950 mt-1 flex flex-wrap justify-center gap-x-2">
          <span v-for="(word, i) in titleWords" :key="i" class="word-item inline-block">
            {{ word }}
          </span>
        </h2>
        <p class="text-slate-600 mt-2">Standar perawatan modern untuk menjaga tampilan kendaraan tetap prima setiap hari.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, idx) in advantages"
          :key="idx"
          class="p-6 rounded-2xl bg-slate-50 border border-blue-100 hover:border-sky-400 hover:shadow-lg transition"
        >
          <div class="w-14 h-14 rounded-2xl bg-sky-100 border border-sky-200 p-3 flex items-center justify-center mb-4">
            <img :src="item.icon" :alt="item.title" class="w-full h-full object-contain" />
          </div>
          <h3 class="text-lg font-bold text-blue-950 mb-2">{{ item.title }}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>