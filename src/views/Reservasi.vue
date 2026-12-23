<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const packages = [
  { id: 'express', name: 'Express Foam Wash', price: 55000 },
  { id: 'hydro', name: 'Aqua Hydro Shield', price: 110000 },
  { id: 'detailing', name: 'Deep Ocean Detailing', price: 250000 }
]

const sizes = [
  { id: 'small', label: 'City Car / Hatchback', extra: 0 },
  { id: 'medium', label: 'Sedan / Sport / Compact SUV', extra: 15000 },
  { id: 'large', label: 'Big SUV / MPV', extra: 30000 }
]

const addons = [
  { id: 'fogging', name: 'Fogging Antibakteri', price: 25000 },
  { id: 'jamur', name: 'Pembersih Jamur Kaca', price: 35000 }
]

const paymentChannels = [
  {
    id: 'qris',
    name: 'QRIS Instan',
    desc: 'Scan via GoPay, OVO, DANA, ShopeePay, atau Mobile Banking',
    badge: 'Populer'
  },
  {
    id: 'va_bca',
    name: 'BCA Virtual Account',
    desc: 'Transfer otomatis dicek sistem tanpa upload bukti',
    prefix: '88010'
  },
  {
    id: 'va_mandiri',
    name: 'Mandiri Virtual Account',
    desc: 'Bayar via Livin by Mandiri atau ATM Mandiri',
    prefix: '89022'
  },
  {
    id: 'va_bri',
    name: 'BRI Virtual Account',
    desc: 'Bayar via BRImo atau ATM BRI',
    prefix: '88810'
  },
  {
    id: 'ewallet',
    name: 'E-Wallet (GoPay / DANA)',
    desc: 'Konfirmasi instan langsung dari aplikasi dompet digital',
    badge: 'Instan'
  }
]

const carKeywords = {
  medium: [
    'sport', 'coupe', 'convertible', 'roadster', 'supercar', 'supra', 'gr86',
    '86', 'brz', 'gtr', 'gt-r', '370z', '350z', 'fairlady', 'mx-5', 'mx5',
    'miata', 'nsx', 'type r', 'rx-7', 'rx7', 'rx-8', 'rx8', 'porsche', '911',
    '718', 'cayman', 'boxster', 'taycan', 'ferrari', 'lamborghini', 'aventador',
    'huracan', 'mclaren', 'mustang', 'camaro', 'corvette', 'bmw m2', 'bmw m3',
    'bmw m4', 'z4', 'audi tt', 'r8', 'amg', 'lexus lc', 'subaru wrx', 'wrx',
    'lancer evo', 'evolution', 'eclipse', 'silvia', 's15', 'celica', 'mr2',
    'civic', 'city', 'accord', 'camry', 'vios', 'altis', 'corolla', 'mazda 2',
    'mazda 3', 'mazda 6', 'cx-3', 'cx3', 'cx-5', 'cx5', 'hr-v', 'hrv', 'wr-v',
    'wrv', 'raize', 'rocky', 'sonet', 'seltos', 'creta', 'juke', 'kicks',
    'xforce', 'outlander', 'chery', 'omoda', 'tiggo', 'ioniq', 'tesla', 'seal',
    'atto 3', 'sedan', 'crossover', 'compact suv'
  ],
  large: [
    'fortuner', 'pajero', 'innova', 'zenix', 'reborn', 'alphard', 'vellfire',
    'voxy', 'serena', 'step wgn', 'avanza', 'xenia', 'veloz', 'calya', 'sigra',
    'ertiga', 'xl7', 'xpander', 'mobilio', 'br-v', 'brv', 'rush', 'terios',
    'stargazer', 'cortez', 'confero', 'byd m6', 'carens', 'livina', 'kijang',
    'panther', 'land cruiser', 'prado', 'palisade', 'santa fe', 'sorento',
    'everest', 'mu-x', 'mux', 'hilux', 'triton', 'ranger', 'navara', 'jimny',
    'wrangler', 'rubicon', 'hiace', 'gran max', 'luxio', 'elgrand', 'odyssey',
    'biante', 'x-trail', 'xtrail', 'cr-v', 'crv', 'mpv', 'suv'
  ],
  small: [
    'brio', 'agya', 'ayla', 'yaris', 'jazz', 'baleno', 'ignis', 'karimun',
    'wagon r', 'sirion', 'march', 'picanto', 'rio', 'swift', 's-presso',
    'spresso', 'mirage', 'etios', 'polo', 'golf', 'mini cooper', 'air ev',
    'atto 1', 'binguo', 'city car', 'hatchback', 'lcgc'
  ]
}

const matchesKeyword = (input, keyword) => {
  if (keyword.length <= 3) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(input)
  }
  return input.includes(keyword)
}

const detectCarSize = (text) => {
  const input = text.toLowerCase().trim()
  if (!input) return null

  if (carKeywords.medium.some((kw) => matchesKeyword(input, kw))) return 'medium'
  if (carKeywords.large.some((kw) => matchesKeyword(input, kw))) return 'large'
  if (carKeywords.small.some((kw) => matchesKeyword(input, kw))) return 'small'

  return null
}

// Senin - Jumat: 08.00 - 21.00 WITA
const weekdayTimes = [
  '08:00 WITA', '09:00 WITA', '10:00 WITA', '11:00 WITA',
  '12:00 WITA', '13:00 WITA', '14:00 WITA', '15:00 WITA',
  '16:00 WITA', '17:00 WITA', '18:00 WITA', '19:00 WITA',
  '20:00 WITA', '21:00 WITA'
]

// Sabtu - Minggu: 07.30 - 22.00 WITA
const weekendTimes = [
  '07:30 WITA', '08:00 WITA', '09:00 WITA', '10:00 WITA',
  '11:00 WITA', '12:00 WITA', '13:00 WITA', '14:00 WITA',
  '15:00 WITA', '16:00 WITA', '17:00 WITA', '18:00 WITA',
  '19:00 WITA', '20:00 WITA', '21:00 WITA', '22:00 WITA'
]

const customerName = ref('')
const customerEmail = ref('tamu@aquaspark.id')
const plateNumber = ref('')
const carModel = ref('')
const selectedPkg = ref('hydro')
const selectedSize = ref('small')
const autoDetectedSize = ref(false)
const selectedAddons = ref([])
const bookingDate = ref('')
const bookingTime = ref('')

// State untuk Modal Sandbox Payment
const activeBooking = ref(null)
const paymentStep = ref('select') // 'select' | 'paying' | 'paid'
const selectedChannel = ref('qris')
const virtualAccountNo = ref('')
const isProcessingPayment = ref(false)
const copiedVa = ref(false)

watch(carModel, (val) => {
  const detected = detectCarSize(val)
  if (detected) {
    selectedSize.value = detected
    autoDetectedSize.value = true
  } else {
    autoDetectedSize.value = false
  }
})

const selectSizeManual = (sizeId) => {
  selectedSize.value = sizeId
  autoDetectedSize.value = false
}

const isWeekend = computed(() => {
  if (!bookingDate.value) return false
  const day = new Date(bookingDate.value + 'T00:00:00').getDay()
  return day === 0 || day === 6
})

const availableTimes = computed(() => (isWeekend.value ? weekendTimes : weekdayTimes))

watch(availableTimes, (newList) => {
  if (bookingTime.value && !newList.includes(bookingTime.value)) {
    bookingTime.value = ''
  }
})

onMounted(() => {
  if (route.query.package) selectedPkg.value = route.query.package
  const user = JSON.parse(
    localStorage.getItem('aquaspark_current_user') ||
    localStorage.getItem('aquaspark_user') ||
    'null'
  )
  if (user && user.role === 'customer') {
    customerName.value = user.name || ''
    customerEmail.value = user.email || ''
    if (user.car && user.car !== 'Belum diisi') carModel.value = user.car
    if (user.plate && user.plate !== '-') plateNumber.value = user.plate
  }
})

const currentPkg = computed(() => packages.find((p) => p.id === selectedPkg.value) || packages[0])
const currentSize = computed(() => sizes.find((s) => s.id === selectedSize.value) || sizes[0])
const currentChannel = computed(() => paymentChannels.find((c) => c.id === selectedChannel.value) || paymentChannels[0])

const addonsTotal = computed(() =>
  selectedAddons.value.reduce((acc, id) => {
    const found = addons.find((a) => a.id === id)
    return acc + (found ? found.price : 0)
  }, 0)
)
const grandTotal = computed(() => currentPkg.value.price + currentSize.value.extra + addonsTotal.value)

const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val)

const submitReservation = () => {
  const newBooking = {
    code: 'AQ-' + Math.floor(100 + Math.random() * 900),
    customerName: customerName.value,
    customerEmail: customerEmail.value,
    plate: plateNumber.value.toUpperCase(),
    car: carModel.value,
    packageName: currentPkg.value.name,
    date: bookingDate.value || 'Hari Ini',
    time: bookingTime.value,
    total: grandTotal.value,
    status: 'Menunggu Pembayaran',
    paymentStatus: 'Belum Lunas',
    paymentMethod: '-'
  }

  const existing = JSON.parse(localStorage.getItem('aquaspark_bookings') || '[]')
  existing.unshift(newBooking)
  localStorage.setItem('aquaspark_bookings', JSON.stringify(existing))

  activeBooking.value = newBooking
  selectedChannel.value = 'qris'
  paymentStep.value = 'select'
}

const proceedToChannel = () => {
  if (currentChannel.value.prefix) {
    const randomDigits = Math.floor(1000000000 + Math.random() * 9000000000)
    virtualAccountNo.value = `${currentChannel.value.prefix}${randomDigits}`
  } else {
    virtualAccountNo.value = ''
  }
  copiedVa.value = false
  paymentStep.value = 'paying'
}

const copyVaNumber = async () => {
  if (!virtualAccountNo.value) return
  try {
    await navigator.clipboard.writeText(virtualAccountNo.value)
    copiedVa.value = true
    setTimeout(() => (copiedVa.value = false), 2000)
  } catch {
    copiedVa.value = true
  }
}

const simulateSuccessPayment = () => {
  if (!activeBooking.value) return
  isProcessingPayment.value = true

  setTimeout(() => {
    const existing = JSON.parse(localStorage.getItem('aquaspark_bookings') || '[]')
    const idx = existing.findIndex((b) => b.code === activeBooking.value.code)

    const updatedData = {
      ...activeBooking.value,
      status: 'Terjadwal',
      paymentStatus: 'Lunas',
      paymentMethod: currentChannel.value.name
    }

    if (idx !== -1) {
      existing[idx] = updatedData
      localStorage.setItem('aquaspark_bookings', JSON.stringify(existing))
    }

    activeBooking.value = updatedData
    isProcessingPayment.value = false
    paymentStep.value = 'paid'
  }, 900)
}

const payOnSite = () => {
  if (!activeBooking.value) return
  const existing = JSON.parse(localStorage.getItem('aquaspark_bookings') || '[]')
  const idx = existing.findIndex((b) => b.code === activeBooking.value.code)

  const updatedData = {
    ...activeBooking.value,
    status: 'Terjadwal',
    paymentStatus: 'Bayar di Lokasi',
    paymentMethod: 'Kasir / COD'
  }

  if (idx !== -1) {
    existing[idx] = updatedData
    localStorage.setItem('aquaspark_bookings', JSON.stringify(existing))
  }

  activeBooking.value = updatedData
  paymentStep.value = 'paid'
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="mb-8">
      <span class="text-sky-600 font-bold text-sm uppercase tracking-wider">Reservasi Online</span>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1">Booking Jadwal Cuci</h1>
    </div>

    <form @submit.prevent="submitReservation" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-blue-100 space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Nama Pemilik</label>
            <input v-model="customerName" type="text" required placeholder="Nama Lengkap" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Nomor Polisi (Plat)</label>
            <input v-model="plateNumber" type="text" required placeholder="KT 1234 XYZ" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 uppercase focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Tipe / Warna Mobil</label>
            <input v-model="carModel" type="text" required placeholder="Contoh: Toyota Supra Merah" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
            <input v-model="bookingDate" type="date" required class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Jam</label>
            <select
              v-model="bookingTime"
              :disabled="!bookingDate"
              required
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-sky-500 outline-none disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="" disabled>
                {{ bookingDate ? 'Pilih Jam (WITA)' : 'Pilih tanggal dulu' }}
              </option>
              <option v-for="jam in availableTimes" :key="jam" :value="jam">
                {{ jam }}
              </option>
            </select>
            <p class="text-[11px] mt-1.5" :class="bookingDate ? 'text-sky-700 font-medium' : 'text-slate-500'">
              <template v-if="bookingDate">
                {{ isWeekend ? 'Sabtu - Minggu: 07.30 - 22.00 WITA' : 'Senin - Jumat: 08.00 - 21.00 WITA' }}
              </template>
              <template v-else>
                Senin - Jumat: 08.00 - 21.00 WITA | Sabtu - Minggu: 07.30 - 22.00 WITA
              </template>
            </p>
          </div>
        </div>

        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-2">Pilih Paket</label>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              v-for="p in packages"
              :key="p.id"
              @click="selectedPkg = p.id"
              class="p-3.5 rounded-xl border text-left transition cursor-pointer"
              :class="selectedPkg === p.id ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-400' : 'border-slate-200'"
            >
              <p class="font-bold text-sm text-blue-950">{{ p.name }}</p>
              <p class="text-xs text-sky-600 font-semibold mt-1">{{ formatRupiah(p.price) }}</p>
            </button>
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="block text-sm font-semibold text-slate-700">Ukuran & Jenis Mobil</label>
            <span
              v-if="autoDetectedSize"
              class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700"
            >
              Terdeteksi otomatis
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              v-for="s in sizes"
              :key="s.id"
              @click="selectSizeManual(s.id)"
              class="p-3 rounded-xl border text-left transition cursor-pointer"
              :class="selectedSize === s.id ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-400' : 'border-slate-200'"
            >
              <p class="font-semibold text-xs text-blue-950">{{ s.label }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ s.extra === 0 ? 'Standar' : `+ ${formatRupiah(s.extra)}` }}</p>
            </button>
          </div>
        </div>

        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-2">Tambahan (Opsional)</label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label v-for="a in addons" :key="a.id" class="flex items-center justify-between p-3 rounded-xl border border-slate-200 cursor-pointer">
              <div class="flex items-center gap-2">
                <input type="checkbox" :value="a.id" v-model="selectedAddons" class="rounded text-sky-600" />
                <span class="text-sm font-medium">{{ a.name }}</span>
              </div>
              <span class="text-xs font-bold text-blue-700">+{{ formatRupiah(a.price) }}</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Ringkasan Biaya -->
      <div class="bg-blue-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl h-fit">
        <h3 class="text-lg font-bold border-b border-blue-800 pb-3 mb-4">Ringkasan Estimasi</h3>
        <div class="space-y-2.5 text-sm text-blue-200">
          <div class="flex justify-between">
            <span>{{ currentPkg.name }}</span>
            <span class="text-white font-semibold">{{ formatRupiah(currentPkg.price) }}</span>
          </div>
          <div class="flex justify-between">
            <span>{{ currentSize.label }}</span>
            <span class="text-white font-semibold">{{ formatRupiah(currentSize.extra) }}</span>
          </div>
          <div class="flex justify-between">
            <span>Add-ons</span>
            <span class="text-white font-semibold">{{ formatRupiah(addonsTotal) }}</span>
          </div>
        </div>
        <div class="border-t border-blue-800 my-5 pt-4 flex justify-between items-center">
          <span class="font-semibold">Total Bayar</span>
          <span class="text-2xl font-extrabold text-sky-400">{{ formatRupiah(grandTotal) }}</span>
        </div>
        <button type="submit" class="w-full py-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-blue-950 font-extrabold text-sm transition cursor-pointer">
          Lanjut ke Pembayaran
        </button>
      </div>
    </form>

    <!-- Modal Sandbox Checkout -->
    <div v-if="activeBooking" class="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/75 backdrop-blur-sm p-4">
      <div class="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-blue-100">
        <!-- Header Gateway Sandbox -->
        <div class="bg-blue-950 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-base">AquaPay Checkout</span>
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-400 text-blue-950">
                Sandbox Mode
              </span>
            </div>
            <p class="text-[11px] text-blue-300 mt-0.5">Order ID: {{ activeBooking.code }} • {{ activeBooking.plate }}</p>
          </div>
          <button @click="activeBooking = null" class="text-blue-300 hover:text-white text-lg cursor-pointer" title="Tutup">
            ✕
          </button>
        </div>

        <!-- Ringkasan Nominal Tagihan -->
        <div class="bg-sky-50 px-6 py-3.5 border-b border-sky-100 flex items-center justify-between">
          <div>
            <p class="text-[11px] text-slate-500 font-medium">Total Tagihan</p>
            <p class="text-xl font-black text-blue-950">{{ formatRupiah(activeBooking.total) }}</p>
          </div>
          <span class="text-xs font-semibold text-sky-700 bg-white px-2.5 py-1 rounded-lg border border-sky-200">
            {{ activeBooking.packageName }}
          </span>
        </div>

        <!-- STEP 1: Pilih Metode Pembayaran -->
        <div v-if="paymentStep === 'select'" class="p-6 space-y-3">
          <p class="text-xs font-bold text-slate-500 uppercase tracking-wider">Pilih Metode Pembayaran</p>

          <div class="space-y-2 max-h-64 overflow-y-auto pr-1">
            <button
              type="button"
              v-for="ch in paymentChannels"
              :key="ch.id"
              @click="selectedChannel = ch.id"
              class="w-full p-3 rounded-xl border text-left transition cursor-pointer flex items-center justify-between"
              :class="selectedChannel === ch.id ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-400/50' : 'border-slate-200 hover:bg-slate-50'"
            >
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-sm text-blue-950">{{ ch.name }}</span>
                  <span v-if="ch.badge" class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                    {{ ch.badge }}
                  </span>
                </div>
                <p class="text-[11px] text-slate-500 mt-0.5">{{ ch.desc }}</p>
              </div>
              <span
                class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                :class="selectedChannel === ch.id ? 'border-sky-600 bg-sky-600' : 'border-slate-300'"
              >
                <span v-if="selectedChannel === ch.id" class="w-1.5 h-1.5 rounded-full bg-white"></span>
              </span>
            </button>
          </div>

          <div class="pt-3 space-y-2">
            <button
              type="button"
              @click="proceedToChannel"
              class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition cursor-pointer"
            >
              Bayar dengan {{ currentChannel.name }}
            </button>
            <button
              type="button"
              @click="payOnSite"
              class="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition cursor-pointer"
            >
              Bayar Nanti di Kasir (COD)
            </button>
          </div>
        </div>

        <!-- STEP 2: Instruksi & Tombol Simulasi Sandbox -->
        <div v-else-if="paymentStep === 'paying'" class="p-6 text-center space-y-4">
          <div class="text-left flex items-center justify-between">
            <button @click="paymentStep = 'select'" class="text-xs font-semibold text-sky-600 hover:underline cursor-pointer">
              ← Ganti Metode
            </button>
            <span class="text-xs font-bold text-slate-700">{{ currentChannel.name }}</span>
          </div>

          <!-- Tampilan QRIS -->
          <div v-if="selectedChannel === 'qris'" class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p class="text-xs font-semibold text-slate-600 mb-3">Scan Kode QRIS di bawah ini</p>
            <div class="w-40 h-40 mx-auto bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center">
              <!-- Ilustrasi QR Code SVG -->
              <svg viewBox="0 0 100 100" class="w-full h-full text-blue-950 fill-current">
                <rect x="5" y="5" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="6"/>
                <rect x="13" y="13" width="12" height="12"/>
                <rect x="67" y="5" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="6"/>
                <rect x="75" y="13" width="12" height="12"/>
                <rect x="5" y="67" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="6"/>
                <rect x="13" y="75" width="12" height="12"/>
                <rect x="42" y="8" width="8" height="8"/>
                <rect x="52" y="18" width="8" height="16"/>
                <rect x="40" y="40" width="20" height="20" rx="3"/>
                <rect x="10" y="44" width="16" height="8"/>
                <rect x="70" y="44" width="22" height="8"/>
                <rect x="44" y="70" width="10" height="22"/>
                <rect x="68" y="68" width="12" height="12"/>
                <rect x="84" y="82" width="10" height="12"/>
              </svg>
            </div>
            <p class="text-[11px] text-slate-400 mt-2">NMID: ID102026AQUASPARK</p>
          </div>

          <!-- Tampilan Virtual Account -->
          <div v-else-if="virtualAccountNo" class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2">
            <p class="text-xs text-slate-500">Nomor Virtual Account</p>
            <div class="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-slate-200">
              <span class="font-mono font-extrabold text-base text-blue-950 tracking-wider">{{ virtualAccountNo }}</span>
              <button
                type="button"
                @click="copyVaNumber"
                class="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 cursor-pointer"
              >
                {{ copiedVa ? 'Tersalin!' : 'Salin' }}
              </button>
            </div>
            <p class="text-[11px] text-slate-500">Otomatis terverifikasi setelah simulasi pembayaran ditekan.</p>
          </div>

          <!-- Tampilan E-Wallet -->
          <div v-else class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <p class="text-xs font-semibold text-slate-700">Permintaan Pembayaran E-Wallet</p>
            <p class="text-xs text-slate-500">Silakan tekan tombol simulasi di bawah untuk menyetujui pembayaran sandbox.</p>
          </div>

          <button
            type="button"
            @click="simulateSuccessPayment"
            :disabled="isProcessingPayment"
            class="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-300 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
          >
            {{ isProcessingPayment ? 'Memverifikasi Pembayaran...' : '✓ Simulasikan Bayar Sukses (Sandbox)' }}
          </button>
        </div>

        <!-- STEP 3: Pembayaran Berhasil -->
        <div v-else class="p-7 text-center">
          <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-3 font-bold">
            ✓
          </div>
          <h3 class="text-xl font-extrabold text-blue-950">Reservasi Terkonfirmasi!</h3>
          <div class="my-4 p-3.5 rounded-2xl bg-sky-50 border border-sky-200 space-y-1">
            <p class="text-xs text-sky-700 font-semibold">Kode Booking</p>
            <p class="text-2xl font-black text-blue-700">{{ activeBooking.code }}</p>
            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
              {{ activeBooking.paymentStatus }} ({{ activeBooking.paymentMethod }})
            </span>
          </div>
          <p class="text-xs text-slate-500 mb-5">Jadwal cuci Anda sudah tercatat dan dapat dipantau langsung di Dashboard.</p>
          <div class="flex gap-3">
            <button @click="activeBooking = null" class="w-1/2 py-2.5 rounded-xl border border-slate-300 font-bold text-sm cursor-pointer">
              Tutup
            </button>
            <RouterLink to="/dashboard" class="w-1/2 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center">
              Lihat Status
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>