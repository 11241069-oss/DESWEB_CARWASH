import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Layanan from '../views/Layanan.vue'
import Reservasi from '../views/Reservasi.vue'
import TentangKami from '../views/TentangKami.vue'
import Kontak from '../views/Kontak.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import ResetPassword from '../views/ResetPassword.vue'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/layanan', name: 'layanan', component: Layanan },
  { path: '/reservasi', name: 'reservasi', component: Reservasi },
  { path: '/tentang-kami', name: 'tentang-kami', component: TentangKami },
  { path: '/kontak', name: 'kontak', component: Kontak },
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/reset-password', name: 'reset-password', component: ResetPassword },
  { path: '/dashboard', name: 'dashboard', component: Dashboard }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router