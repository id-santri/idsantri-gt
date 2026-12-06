<script setup>
import Auth from '@/model/Auth'
import Profile from '@/model/Profile'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
import { dataGuruTugas } from '@/stores/data' // 1. Import store Anda
import { useLaporanStore } from '@/stores/data' // 1. Import store Anda
import config from '@/config'

const guruStore = dataGuruTugas() // 2. Inisialisasi store
const laporanStore = useLaporanStore() // 2. Inisialisasi store

const email = ref('')
const otp_verify = ref('')
// const rememberMe = ref(false)
const router = useRouter()

// State penanda status pengiriman email
const isEmailSent = ref(false)
const isLoading = ref(false)
const handleRequestOtp = async () => {
  if (!email.value) {
    toast('Silakan masukkan alamat email terlebih dahulu.', {
      type: 'error',
      position: 'top-center',
      autoClose: 1000,
      dangerouslyHTMLString: true,
    })
    return
  }
  isLoading.value = true
  try {
    const response = await Auth.requestOtp(email.value)
    console.log('Response dari API:', response)
    isEmailSent.value = true
    toast(response?.message || 'OTP berhasil dikirim ke email Anda. silakan periksa email Anda.', {
      type: 'info',
      position: 'top-center',
      autoClose: 3000,
      dangerouslyHTMLString: true,
    })
  } catch (error) {
    toast('Terjadi kesalahan saat mengirim OTP, masukkan email yang sudah terdaftar.', {
      type: 'error',
      position: 'top-center',
      autoClose: 4000,
      dangerouslyHTMLString: true,
    })
    // console.error('Terjadi kesalahan saat mengirim OTP:', error)
  } finally {
    // Anda bisa menambahkan logika loading di sini jika diperlukan
    isLoading.value = false
  }

  // console.log('Mengirim OTP ke email:', email.value)
  // Tambahkan pemanggilan API kirim OTP di sini...

  // Ubah state menjadi true agar form berganti menampilkan input OTP

  // TAHAP 2: Jika email sudah dikirim (Proses verifikasi OTP)
}
const handleVerifyOtp = async () => {
  if (!otp_verify.value) {
    toast('Silakan masukkan kode OTP.', {
      type: 'error',
      position: 'top-center',
      dangerouslyHTMLString: true,
    })
    return
  }
  isLoading.value = true
  try {
    const response = await Auth.verifyOtp(email.value, otp_verify.value)
    console.log('Response dari API:', response)

    // 3. Panggil action Pinia untuk mengambil API profile & menyimpannya ke detailData
    await guruStore.getProfileGuru()

    console.log('Data Profile dari Pinia:', guruStore.detailData)

    // await laporanStore.getTotalLaporan() // Panggil action untuk mengambil daftar laporan
    // console.log('Daftar Laporan dari Pinia:', laporanStore.daftarLaporan)

    // 2. Panggil API untuk mengambil data profile
    // const profileResponse = await Profile.get() // Sesuaikan nama fungsi API profile Anda
    // console.log('Data Profile:', profileResponse)

    // Simpan objek data profil ke localStorage (wajib diubah ke string JSON)
    // localStorage.setItem('profile', JSON.stringify(profileResponse.data))

    toast(response?.message || 'Selamat datang di Aplikasi Guru Tugas!', {
      type: 'info',
      position: 'top-center',
      dangerouslyHTMLString: true,
    })
    // Jika verifikasi berhasil, lanjutkan ke proses login
    // Anda bisa menambahkan logika untuk menyimpan token atau data login di sini

    router.push('/dashboard')
  } catch (error) {
    toast(error.message || 'Terjadi kesalahan saat memverifikasi OTP.', {
      type: 'error',
      position: 'top-center',
      dangerouslyHTMLString: true,
    })
    // console.error('Terjadi kesalahan saat memverifikasi OTP:', error)
  } finally {
    // Anda bisa menambahkan logika loading di sini jika diperlukan
    isLoading.value = false
  }

  // console.log('Verifikasi OTP:', otp_verify.value)
  // Tambahkan pemanggilan API verifikasi OTP di sini...

  // 1. Buat dan simpan token setelah OTP valid
  // const dummyToken = 'dummy-token-' + btoa(email.value) + '-' + Date.now()
  // localStorage.setItem('token', dummyToken)

  // 2. Simpan data login lengkap ke Local Storage
  // const loginData = {
  //   email: email.value,
  //   otp_verify: otp_verify.value,
  //   rememberMe: rememberMe.value,
  // }

  // 3. Redirect ke halaman dashboard
}

const handleLogin = async () => {
  // TAHAP 1: Jika email belum dikirim
  if (!isEmailSent.value) {
    await handleRequestOtp()
  } else {
    await handleVerifyOtp()
  }
}
</script>

<template>
  <!-- Tampilan Loading -->
  <div
    v-if="isLoading"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity"
  >
    <div class="flex flex-col items-center rounded-2xl bg-white/95 p-7 shadow-2xl">
      <!-- Animasi Double Ring Modern Warna Hijau Muda (text-accent-content) -->
      <div class="relative flex h-16 w-16 items-center justify-center">
        <!-- Ring Luar Berputar -->
        <div
          class="absolute h-16 w-16 animate-spin rounded-full border-4 border-accent-content border-t-transparent"
        ></div>
        <!-- Ring Dalam Berputar Terbalik -->
        <div
          class="absolute h-10 w-10 animate-spin rounded-full border-4 border-accent-content/40 border-b-transparent [animation-direction:reverse]"
        ></div>
        <!-- Titik Tengah Berdenyut -->
        <div class="h-3 w-3 animate-pulse rounded-full bg-accent-content"></div>
      </div>

      <!-- Teks Dinamis Sesuai Tahap -->
      <p class="mt-4 text-sm font-semibold tracking-wide text-brand-darkgreen">
        {{ !isEmailSent ? 'Mengirim Kode OTP...' : 'Memverifikasi OTP...' }}
      </p>
      <p class="mt-1 text-xs text-gray-500">Mohon tunggu sebentar</p>
    </div>
  </div>
  <!-- Container Tampilan Mobile (Simulasi Layar HP) -->
  <div
    class="mx-auto my-0 flex min-h-screen max-w-109.5 flex-col justify-between bg-brand-white px-6 py-8 shadow-xl font-sans"
  >
    <!-- Bagian Atas / Header -->
    <div class="mt-8 text-center">
      <div
        class="mx-auto flex h-25 w-25 pt-7 items-center justify-center rounded-full bg-brand-darkgreen text-brand-yellow text-3xl font-bold"
      >
        <img src="../assets/logo-s.png" class="flex items-center justify-center rounded-[7px]" />
      </div>
      <h2 class="mt-6 text-2xl font-bold text-accent-content my-2">Aplikasi</h2>
      <p
        class="mx-auto max-w-85 text-[20px] font-bold uppercase leading-[1.22] tracking-[.2px] text-primary"
      >
        Guru Tugas
      </p>
      <p class="mx-auto max-w-85 text-[16px] leading-[1.22] tracking-[.2px] text-base-content">
        {{ config.LEMBAGA }}
      </p>
      <p class="mx-auto max-w-85 text-[16px] leading-[1.22] tracking-[.2px] text-base-content">
        {{ config.NAME_LEMBAGA }} {{ config.LEMBAGA_CITY }}
      </p>
      <!-- <p class="mt-2 text-sm text-gray-500">Silakan masuk ke akun Anda</p> -->
    </div>

    <!-- Bagian Form Utama -->
    <div class="mt-8 flex-1">
      <form @submit.prevent="handleLogin" class="space-y-5">
        <!-- Input Email -->
        <div v-show="!isEmailSent">
          <label class="block text-sm font-medium text-center text-brand-darkgreen mb-1.5"
            >Masukkan Alamat Email</label
          >
          <input
            v-model="email"
            type="email"
            :required="!isEmailSent"
            placeholder="nama@email.com"
            class="w-full px-4 py-3 bg-base-100 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-darkgreen focus:ring-2 focus:ring-brand-darkgreen/20 transition text-sm text-center"
          />
        </div>

        <!-- Input Password -->
        <div v-show="isEmailSent">
          <label class="block text-sm text-center font-medium text-brand-darkgreen mb-1.5"
            >Kode OTP</label
          >
          <input
            v-model="otp_verify"
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            @input="otp_verify = otp_verify.replace(/\D/g, '')"
            :required="isEmailSent"
            placeholder="masukkan kode OTP"
            class="w-full px-4 py-3 bg-base-100 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-darkgreen focus:ring-2 focus:ring-brand-darkgreen/20 transition text-sm text-center"
          />
        </div>

        <!-- Opsi Tambahan -->
        <!-- <div class="flex items-center justify-between text-xs pt-1">
          <label class="flex items-center text-brand-darkgreen">
            <input
              v-model="rememberMe"
              type="checkbox"
              class="h-4 w-4 rounded text-brand-darkgreen focus:ring-brand-darkgreen border-gray-300 accent-brand-darkgreen mr-2"
            />
            Ingat Saya
          </label>
          <a href="#" class="font-medium text-brand-darkgreen hover:underline">Lupa Sandi?</a>
        </div> -->

        <!-- Tombol Submit -->
        <button
          v-if="!isEmailSent"
          type="submit"
          :disabled="isLoading"
          class="w-full mt-4 py-3.5 bg-primary text-accent-content font-semibold rounded-xl shadow-md hover:bg-opacity-95 active:scale-[0.99] transition-all text-center"
        >
          Request OTP
        </button>
        <button
          v-else
          type="submit"
          :disabled="isLoading"
          class="w-full mt-4 py-3.5 bg-primary text-accent-content font-semibold rounded-xl shadow-md hover:bg-opacity-95 active:scale-[0.99] transition-all text-center"
        >
          Verify
        </button>
      </form>
    </div>

    <!-- Bagian Footer / Navigasi Pindah Halaman -->
    <div class="mt-8 text-center text-sm text-brand-darkgreen">
      Belum punya akun?
      <router-link
        to="/register"
        class="font-bold text-brand-darkgreen border-b-2 border-brand-yellow pb-0.5 hover:text-opacity-80"
      >
        Daftar di sini
      </router-link>
    </div>
  </div>
</template>
