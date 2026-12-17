import { createRouter, createWebHistory } from 'vue-router'
import Form from '@/pages/Form.vue'
import Dashboard from '@/pages/Dashboard.vue'
import QrCode from '@/pages/QrCode.vue'
import Pjgt from '@/pages/Pjgt.vue'
import Laporan from '@/pages/Laporan.vue'
import Sertifikat from '@/pages/Sertifikat.vue'
import Rekap from '@/pages/Rekap.vue'
import Login from '@/pages/Login.vue'
import Register from '@/pages/Register.vue'
import HalamanUtama from '@/layout/HalamanUtama.vue'
import HalamanLogin from '@/layout/HalamanLogin.vue'
import Auth from '@/model/Auth.js'
import Tatib from '@/pages/Tatib.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '',
      name: 'halaman-utama',
      component: HalamanUtama,
      children: [
        {
          path: '/dashboard',
          name: 'dashboard',
          component: Dashboard,
        },
        {
          path: '/lapor/:id?',
          name: 'form',
          component: Form,
        },
        {
          path: '/qr',
          name: 'qr-code',
          component: QrCode,
        },
        {
          path: '/pjgt',
          name: 'pjgt',
          component: Pjgt,
        },
        {
          path: '/laporan',
          name: 'laporan',
          component: Laporan,
        },
        {
          path: '/sertifikat',
          name: 'sertifikat',
          component: Sertifikat,
        },
        {
          path: '/tatib',
          name: 'tatib',
          component: Tatib,
        },
        {
          path: '/laporan',
          name: 'laporan',
          component: Rekap,
        },
        {
          path: '/laporan/:id',
          name: 'laporan-by-id',
          component: Laporan,
        },
      ],
    },
    {
      path: '',
      name: 'halaman-login',
      component: HalamanLogin,
      children: [
        {
          path: '/login',
          name: 'login',
          component: Login,
        },
        {
          path: '/register',
          name: 'register',
          component: Register,
        },
      ],
    },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: import('../pages/NotFoundPage.vue') },
  ],
})
router.beforeEach((to) => {
  // console.log("beforeEach to", to.fullPath);
  if (to.fullPath == '/') {
    return '/login'
  }

  // Mengambil token (contoh menggunakan localStorage, silakan sesuaikan dengan state management Anda)
  const token = Auth.isLoggedIn()

  // jika route tujuan adalah /login atau /register
  if (to.fullPath === '/login' || to.fullPath === '/register') {
    // maka jika sudah punya token, redirect ke /home
    if (token) {
      return '/dashboard'
    }
  }
  // else (jika route tujuan bukan /login atau /register)
  else {
    // jika tidak punya token, redirect ke /login
    if (!token) {
      return '/login'
    }
  }

  return true
})

export default router
