<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
const titleWords = ['Paket', 'Perawatan', 'Terbaik']
const activeId = ref('hydro')
let ctx = null

const packages = [
  {
    id: 'express',
    name: 'Express Foam Wash',
    price: 'Rp 55.000',
    duration: '30 Menit',
    badge: 'Cepat & Hemat',
    icon: '/pressure-washer.png',
    description: 'Pencucian eksterior cepat dengan salju aktif pH-netral yang aman untuk cat mobil.',
    features: [
      'Snow foam wash & bilas tekanan tinggi',
      'Pembersihan velg & semir ban',
      'Pengeringan microfiber anti-baret',
      'Vakum karpet bagian depan'
    ]
  },
  {
    id: 'hydro',
    name: 'Aqua Hydro Shield',
    price: 'Rp 110.000',
    duration: '60 Menit',
    badge: 'Paling Laris',
    icon: '/car-insurance.png',
    description: 'Perawatan menyeluruh luar-dalam lengkap dengan lapisan hydrophobic agar air tidak menempel.',
    features: [
      'Semua fitur Express Foam Wash',
      'Hydrophobic spray wax perlindungan kilap',
      'Vakum & pembersihan detail seluruh interior',
      'Pembersihan kaca & fogging antibakteri'
    ]
  },
  {
    id: 'detailing',
    name: 'Deep Ocean Detailing',
    price: 'Rp 250.000',
    duration: '120 Menit',
    badge: 'Sultan Treatment',
    icon: '/crown.png',
    description: 'Restorasi tampilan mobil seperti baru keluar dealer hingga ke sela mesin dan kabin.',
    features: [
      'Semua fitur Aqua Hydro Shield',
      'Pembersihan ruang mesin (Engine Bay)',
      'Perawatan jok kulit / deep clean kain',
      'Jamur kaca removal & ceramic sealant'
    ]
  }
]

const orderedPackages = () => {
  const center = packages.find((p) => p.id === activeId.value)
  const others = packages.filter((p) => p.id !== activeId.value)
  return [others[0], center, others[1]]
}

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
  <section ref="sectionRef" class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-2xl mx-auto mb-12">
      <span class="text-sky-600 font-bold text-sm uppercase tracking-wider">Pilihan Paket</span>
      <h2 class="text-3xl font-extrabold text-blue-950 mt-1 flex flex-wrap justify-center gap-x-2">
        <span v-for="(word, i) in titleWords" :key="i" class="word-item inline-block">
          {{ word }}
        </span>
      </h2>
      <p class="text-slate-600 mt-2">Klik pada kartu paket di kiri atau kanan untuk menggesernya ke sorotan tengah.</p>
    </div>

    <TransitionGroup
      name="card-slide"
      tag="div"
      class="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch relative"
    >
      <div
        v-for="pkg in orderedPackages()"
        :key="pkg.id"
        @click="activeId = pkg.id"
        class="rounded-3xl p-7 flex flex-col justify-between transition-all duration-500 ease-out cursor-pointer"
        :class="activeId === pkg.id
          ? 'bg-gradient-to-b from-blue-900 to-blue-950 text-white shadow-2xl ring-4 ring-sky-400 md:scale-105 z-10'
          : 'bg-white text-slate-800 border border-blue-100 shadow-md hover:border-sky-400 hover:shadow-xl'"
      >
        <div>
          <div class="flex items-center justify-between mb-4">
            <div
              class="w-13 h-13 rounded-2xl p-2.5 flex items-center justify-center transition-colors duration-300"
              :class="activeId === pkg.id ? 'bg-sky-400' : 'bg-sky-100'"
            >
              <img :src="pkg.icon" :alt="pkg.name" class="w-8 h-8 object-contain" />
            </div>
            <span
              class="text-xs font-bold px-3 py-1 rounded-full transition-colors duration-300"
              :class="activeId === pkg.id ? 'bg-sky-400 text-blue-950' : 'bg-blue-50 text-blue-700'"
            >
              {{ pkg.badge }}
            </span>
          </div>

          <h3 class="text-xl font-extrabold" :class="activeId === pkg.id ? 'text-white' : 'text-blue-950'">
            {{ pkg.name }}
          </h3>
          <p class="text-xs mt-1 mb-4" :class="activeId === pkg.id ? 'text-blue-200' : 'text-slate-500'">
            {{ pkg.description }}
          </p>

          <div class="mb-5">
            <span class="text-3xl font-extrabold" :class="activeId === pkg.id ? 'text-sky-300' : 'text-blue-700'">
              {{ pkg.price }}
            </span>
            <span class="text-xs ml-1" :class="activeId === pkg.id ? 'text-blue-300' : 'text-slate-400'">
              ({{ pkg.duration }})
            </span>
          </div>

          <ul class="space-y-2.5 text-sm mb-8">
            <li v-for="(feat, i) in pkg.features" :key="i" class="flex items-start gap-2.5">
              <i class="fa-solid fa-circle-check mt-0.5" :class="activeId === pkg.id ? 'text-sky-400' : 'text-blue-600'"></i>
              <span :class="activeId === pkg.id ? 'text-blue-100' : 'text-slate-600'">{{ feat }}</span>
            </li>
          </ul>
        </div>

        <RouterLink
          :to="{ path: '/reservasi', query: { package: pkg.id } }"
          @click.stop
          class="w-full py-3 rounded-xl font-bold text-sm text-center transition flex items-center justify-center gap-2"
          :class="activeId === pkg.id
            ? 'bg-sky-400 hover:bg-sky-300 text-blue-950 shadow-lg'
            : 'bg-blue-600 hover:bg-blue-700 text-white'"
        >
          Pilih Paket Ini
        </RouterLink>
      </div>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.card-slide-move {
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>