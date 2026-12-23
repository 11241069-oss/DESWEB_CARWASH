<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
const titleWords = ['Cara', 'Kerja', 'AquaSpark']
let ctx = null

const steps = [
  { num: '01', icon: '/user.png', title: 'Daftar / Masuk Akun', desc: 'Buat akun dalam hitungan detik untuk menyimpan data kendaraan.' },
  { num: '02', icon: '/time.png', title: 'Pilih Paket & Jadwal', desc: 'Tentukan paket cuci, ukuran mobil, dan jam kedatangan pilihan.' },
  { num: '03', icon: '/car-lift.png', title: 'Proses Cuci Hidrolik', desc: 'Tim profesional kami mencuci mobil Anda dengan busa salju premium.' },
  { num: '04', icon: '/clean-car.png', title: 'Mobil Kilau Siap Jalan', desc: 'Cek hasil akhir di area inspeksi dan lakukan pembayaran di kasir.' }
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
  <section ref="sectionRef" class="py-16 bg-blue-50/70 border-y border-blue-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="text-sky-600 font-bold text-sm uppercase tracking-wider">Alur Layanan</span>
        <h2 class="text-3xl font-extrabold text-blue-950 mt-1 flex flex-wrap justify-center gap-x-2">
          <span v-for="(word, i) in titleWords" :key="i" class="word-item inline-block">
            {{ word }}
          </span>
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="step in steps"
          :key="step.num"
          class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm relative"
        >
          <span class="text-4xl font-black text-sky-100 absolute top-4 right-5">{{ step.num }}</span>
          <div class="w-13 h-13 rounded-2xl bg-sky-100 border border-sky-200 p-2.5 flex items-center justify-center mb-4">
            <img :src="step.icon" :alt="step.title" class="w-8 h-8 object-contain" />
          </div>
          <h3 class="font-bold text-blue-950 mb-1.5">{{ step.title }}</h3>
          <p class="text-xs text-slate-600 leading-relaxed">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>