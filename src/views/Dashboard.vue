<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const user = ref(null)
const bookings = ref([])

// State untuk edit profil customer
const isEditingProfile = ref(false)
const editForm = ref({ name: '', phone: '', car: '', plate: '' })
const saveNotice = ref(false)

// Data awal contoh supaya saat demo langsung terlihat hidup
const defaultSampleBookings = [
  {
    code: 'AQ-101',
    customerName: 'Budi Santoso',
    customerEmail: 'user@aquaspark.id',
    plate: 'B 1928 KLM',
    car: 'Honda HR-V Biru Metalik',
    packageName: 'Aqua Hydro Shield',
    date: '2026-12-03',
    time: '10:00 WITA',
    total: 125000,
    status: 'Sedang Dicuci',
    paymentStatus: 'Lunas',
    paymentMethod: 'QRIS Instan'
  },
  {
    code: 'AQ-102',
    customerName: 'Dina Maharani',
    customerEmail: 'dina@email.com',
    plate: 'D 8821 ZXC',
    car: 'Toyota Innova Zenix',
    packageName: 'Deep Ocean Detailing',
    date: '2026-12-03',
    time: '11:00 WITA',
    total: 280000,
    status: 'Selesai',
    paymentStatus: 'Lunas',
    paymentMethod: 'BCA Virtual Account'
  }
]

onMounted(() => {
  const savedUser = localStorage.getItem('aquaspark_current_user')
  if (!savedUser) {
    router.push('/login')
    return
  }
  user.value = JSON.parse(savedUser)
  editForm.value = {
    name: user.value.name || '',
    phone: user.value.phone || '',
    car: user.value.car || '',
    plate: user.value.plate || ''
  }

  let storedBookings = JSON.parse(localStorage.getItem('aquaspark_bookings') || 'null')
  if (!storedBookings) {
    storedBookings = defaultSampleBookings
    localStorage.setItem('aquaspark_bookings', JSON.stringify(storedBookings))
  }
  bookings.value = storedBookings
})

// Simpan perubahan profil customer
const saveProfile = () => {
  user.value.name = editForm.value.name
  user.value.phone = editForm.value.phone
  user.value.car = editForm.value.car
  user.value.plate = editForm.value.plate.toUpperCase()

  localStorage.setItem('aquaspark_current_user', JSON.stringify(user.value))

  // Update juga di daftar users terdaftar jika ada
  const users = JSON.parse(localStorage.getItem('aquaspark_users') || '[]')
  const idx = users.findIndex((u) => u.email === user.value.email)
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...user.value }
    localStorage.setItem('aquaspark_users', JSON.stringify(users))
  }

  isEditingProfile.value = false
  saveNotice.value = true
  setTimeout(() => (saveNotice.value = false), 3000)
}

// Filter pesanan khusus pelanggan yang sedang login
const customerBookings = computed(() => {
  if (!user.value) return []
  return bookings.value.filter(
    (b) =>
      b.customerEmail === user.value.email ||
      b.customerName.toLowerCase() === user.value.name.toLowerCase()
  )
})

const deleteBooking = (code) => {
  bookings.value = bookings.value.filter((b) => b.code !== code)
  localStorage.setItem('aquaspark_bookings', JSON.stringify(bookings.value))
}

const handleLogout = () => {
  localStorage.removeItem('aquaspark_current_user')
  router.push('/login')
}

const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val)

const statusBadgeClass = (status) => {
  if (status === 'Selesai') return 'bg-emerald-100 text-emerald-700'
  if (status === 'Sedang Dicuci') return 'bg-sky-100 text-sky-700'
  if (status === 'Menunggu Pembayaran') return 'bg-rose-100 text-rose-700'
  return 'bg-amber-100 text-amber-700'
}
</script>

<template>
  <div v-if="user" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Kartu Profil Customer (Kiri) -->
      <div class="bg-white p-6 sm:p-8 rounded-3xl border border-blue-100 shadow-md h-fit space-y-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white flex items-center justify-center text-2xl font-black shadow-md">
            {{ user.name.charAt(0).toUpperCase() }}
          </div>
          <div>
            <span class="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-bold">Member AquaSpark</span>
            <h1 class="text-xl font-extrabold text-blue-950 mt-0.5">{{ user.name }}</h1>
            <p class="text-xs text-slate-500">{{ user.email }}</p>
          </div>
        </div>

        <div v-if="saveNotice" class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
          <i class="fa-solid fa-check-circle mr-1"></i> Profil berhasil diperbarui!
        </div>

        <!-- Mode Tampil Profil -->
        <div v-if="!isEditingProfile" class="space-y-3 text-sm border-t border-slate-100 pt-4">
          <div class="flex justify-between">
            <span class="text-slate-500">No. WhatsApp</span>
            <span class="font-bold text-slate-800">{{ user.phone || '-' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Kendaraan Utama</span>
            <span class="font-bold text-slate-800">{{ user.car || '-' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Plat Nomor</span>
            <span class="font-bold text-blue-700">{{ user.plate || '-' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">AquaPoints</span>
            <span class="font-extrabold text-amber-500"><i class="fa-solid fa-star"></i> {{ user.points || 50 }} Poin</span>
          </div>

          <div class="pt-4 flex gap-2">
            <button
              @click="isEditingProfile = true"
              class="w-2/3 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition cursor-pointer"
            >
              <i class="fa-solid fa-pen mr-1"></i> Edit Profil
            </button>
            <button
              @click="handleLogout"
              class="w-1/3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white font-bold text-xs transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>

        <!-- Mode Edit Profil -->
        <form v-else @submit.prevent="saveProfile" class="space-y-3 border-t border-slate-100 pt-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap</label>
            <input v-model="editForm.name" type="text" required class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp</label>
            <input v-model="editForm.phone" type="text" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tipe / Warna Mobil</label>
            <input v-model="editForm.car" type="text" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Plat Nomor</label>
            <input v-model="editForm.plate" type="text" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs uppercase" />
          </div>
          <div class="flex gap-2 pt-2">
            <button type="button" @click="isEditingProfile = false" class="w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer">
              Batal
            </button>
            <button type="submit" class="w-1/2 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer">
              Simpan
            </button>
          </div>
        </form>
      </div>

      <!-- Riwayat & Status Cucian Customer (Kanan) -->
      <div class="lg:col-span-2 space-y-5">
        <div class="bg-gradient-to-r from-blue-950 to-sky-700 text-white p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-extrabold">Status & Riwayat Cuci Mobil Anda</h2>
            <p class="text-xs text-blue-200 mt-0.5">Pantau progres pencucian kendaraan Anda secara langsung di sini.</p>
          </div>
          <RouterLink
            to="/reservasi"
            class="bg-sky-400 hover:bg-sky-300 text-blue-950 font-bold text-xs px-5 py-3 rounded-xl transition shrink-0 text-center"
          >
            + Booking Cuci Baru
          </RouterLink>
        </div>

        <div v-if="customerBookings.length" class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            v-for="item in customerBookings"
            :key="item.code"
            class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-3 py-1 rounded-lg bg-blue-950 text-sky-300 font-bold text-xs">{{ item.code }}</span>
                <span class="px-3 py-1 rounded-full text-xs font-bold" :class="statusBadgeClass(item.status)">
                  {{ item.status }}
                </span>
              </div>
              <h3 class="font-extrabold text-lg text-blue-950">{{ item.car }}</h3>
              <p class="text-xs font-bold text-slate-500 mb-3">Plat: {{ item.plate }}</p>
              <div class="text-xs text-slate-600 space-y-1.5 bg-slate-50 p-3.5 rounded-xl">
                <p><span class="font-semibold">Paket:</span> {{ item.packageName }}</p>
                <p><span class="font-semibold">Jadwal:</span> {{ item.date }} ({{ item.time }})</p>
                <p><span class="font-semibold">Total Biaya:</span> {{ formatRupiah(item.total) }}</p>
                <p v-if="item.paymentStatus">
                  <span class="font-semibold">Pembayaran:</span>
                  <span
                    class="font-bold ml-1"
                    :class="item.paymentStatus === 'Lunas' ? 'text-emerald-600' : 'text-amber-600'"
                  >
                    {{ item.paymentStatus }}
                  </span>
                  <span v-if="item.paymentMethod && item.paymentMethod !== '-'" class="text-slate-500">
                    ({{ item.paymentMethod }})
                  </span>
                </p>
              </div>
            </div>

            <button
              v-if="item.status === 'Terjadwal' || item.status === 'Menunggu Pembayaran'"
              @click="deleteBooking(item.code)"
              class="mt-4 w-full py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
            >
              Batalkan Reservasi
            </button>
          </div>
        </div>

        <div v-else class="bg-white p-12 rounded-3xl border border-blue-100 text-center">
          <i class="fa-solid fa-car-wash text-4xl text-sky-300 mb-3"></i>
          <p class="text-slate-700 font-bold">Belum ada riwayat cucian</p>
          <p class="text-xs text-slate-400 mt-1">Klik tombol "+ Booking Cuci Baru" di atas untuk membuat jadwal.</p>
        </div>
      </div>
    </div>
  </div>
</template>