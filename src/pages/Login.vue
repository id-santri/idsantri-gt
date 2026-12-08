<script setup>
import Auth from '@/model/Auth'
import Profile from '@/model/Profile'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'
import { dataGuruTugas } from '@/stores/data' // 1. Import store Anda
import { useLaporanStore } from '@/stores/data' // 1. Import store Anda
import config from '@/config'
import LoadingCard from '@/components/LoadingCard.vue'
import LoadingIndicator from '@/components/LoadingIndicator.vue'

const guruStore = dataGuruTugas() // 2. Inisialisasi store
const laporanStore = useLaporanStore() // 2. Inisialisasi store

const email = ref('')
const otp_verify = ref('')
// const rememberMe = ref(false)
const router = useRouter()

// State penanda status pengiriman email
const isEmailSent = ref(false)
const isLoading = ref(false) // State untuk menandai status loading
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
  <!-- Tampilan loading (Tetap sama) -->
  <loading-card
    v-if="isLoading"
    :message="!isEmailSent ? 'Mengirim Kode OTP...' : 'Memverifikasi OTP...'"
  />

  <!-- Container Utama: Tinggi pas 1 layar (h-dvh) & anti-scroll (overflow-hidden) -->
  <div
    class="relative mx-auto my-0 flex h-dvh max-w-109.5 flex-col justify-between overflow-hidden bg-linear-to-b from-green-900 to-green-500 font-sans shadow-xl"
  >
    <!-- 🎨 Dekorasi Motif Lingkaran Latar Belakang -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden z-0">
      <!-- Lingkaran Kuning Kiri Atas -->

      <div
        class="absolute -top-24 -left-20 h-68 w-68 rounded-full border-26 opacity-50 border-[#c8d831]/85"
      ></div>

      <!-- Lingkaran Besar Hijau Muda Tengah -->
      <div
        class="absolute bottom-90 right-1/2 -translate-x-1/4 h-42 w-42 rounded-full bg-[#389b48]/45"
      ></div>

      <!-- Lingkaran Kuning Kanan Atas -->
      <div
        class="absolute -top-1 -right-24 h-34 w-34 rounded-full border-24 border-[#c8d831]/85"
      ></div>

      <!-- Lengkungan Hijau Gelap Bawah Kanan -->
      <div class="absolute top-36 -right-14 h-44 w-44 rounded-full bg-green-950/30"></div>
    </div>

    <!-- Bagian Atas / Header Hijau (Proporsional & Fleksibel) -->
    <div
      class="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-4 text-center text-white"
    >
      <!-- Logo dalam Glass Badge -->
      <div
        class="mb-4 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/25 bg-white/15 p-3 shadow-lg backdrop-blur-md"
      >
        <div
          class="flex h-full w-full items-center justify-center rounded-2xl bg-white p-2.5 shadow-inner"
        >
          <img src="../assets/logo-trans.png" alt="Logo" class="h-full w-full object-contain" />
        </div>
      </div>

      <!-- Judul Aplikasi -->
      <h2 class="text-2xl font-semibold tracking-wide text-white">Aplikasi</h2>
      <p class="mt-0.5 text-xl font-bold uppercase tracking-wider text-[#bef264]">Guru Tugas</p>
      <p class="mt-1 max-w-xs text-sm text-[17px] leading-snug text-emerald-100/90">
        {{ config.LEMBAGA }}
      </p>
      <p class="max-w-xs text-sm text-[17px] leading-snug text-emerald-100/90">
        {{ config.NAME_LEMBAGA }} {{ config.LEMBAGA_CITY }}
      </p>
      <img
        src="@/assets/mds.png"
        alt="Sekolah"
        class="pointer-events-none absolute right-0 -bottom-3 -z-10 h-44 w-auto object-contain opacity-25 mix-blend-luminosity"
      />
    </div>

    <!-- Bagian Bawah: Kartu Form Putih Melengkung (Bottom Sheet) -->
    <div
      class="relative z-20 flex flex-col justify-between rounded-t-[32px] bg-primary-content px-7 pt-7 pb-6 shadow-[0_-10px_30px_rgba(0,0,0,0.15)]"
    >
      <!-- Form Utama -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Input Email (Tetap memakai v-show="!isEmailSent") -->
        <div v-show="!isEmailSent">
          <label class="mb-2 block text-left text-sm font-bold text-base-content">
            Masukkan Alamat Email
          </label>
          <div class="relative flex items-center">
            <!-- Ikon Amplop -->
            <span class="pointer-events-none absolute left-4 text-gray-400">
              <svg
                xmlns="http://w3.org"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </span>
            <input
              v-model="email"
              type="email"
              :required="!isEmailSent"
              placeholder="nama@email.com"
              class="w-full rounded-2xl border border-transparent bg-base-300 py-3.5 pr-4 pl-12 text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#10b981] focus:bg-white focus:ring-4 focus:ring-[#10b981]/15 focus:outline-none"
            />
          </div>
        </div>

        <!-- Input Kode OTP (Tetap memakai v-show="isEmailSent") -->
        <div v-show="isEmailSent">
          <label class="mb-2 block text-left text-sm font-bold text-base-content">
            Masukkan Kode OTP
          </label>
          <div class="relative flex items-center">
            <!-- Ikon Keamanan/OTP -->
            <span class="pointer-events-none absolute left-4 text-gray-400">
              <svg
                xmlns="http://w3.org"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </span>
            <input
              v-model="otp_verify"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              @input="otp_verify = otp_verify.replace(/\D/g, '')"
              :required="isEmailSent"
              placeholder="Masukkan 6 digit kode OTP"
              class="w-full rounded-2xl border border-transparent bg-base-300 py-3.5 pr-4 pl-12 text-sm tracking-widest text-gray-800 placeholder-gray-400 transition-all focus:border-[#10b981] focus:bg-white focus:ring-4 focus:ring-[#10b981]/15 focus:outline-none"
            />
          </div>
        </div>

        <!-- Tombol Submit: Request OTP -->
        <button
          v-if="!isEmailSent"
          type="submit"
          :disabled="isLoading"
          class="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#bef264] via-[#84cc16] to-[#34d399] py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-lime-500/25 transition-all hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
        >
          <span>Request OTP</span>
          <svg
            xmlns="http://w3.org"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

        <!-- Tombol Submit: Verify OTP -->
        <button
          v-else
          type="submit"
          :disabled="isLoading"
          class="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#bef264] via-[#84cc16] to-[#34d399] py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-lime-500/25 transition-all hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
        >
          <span>Verify OTP</span>
          <svg
            xmlns="http://w3.org"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </form>

      <!-- Bagian Footer / Navigasi Pindah Halaman -->
      <div class="mt-6 text-center text-sm text-base-content">
        Belum punya akun?
        <router-link
          to="/register"
          class="font-bold text-accent-content underline decoration-[#84cc16] decoration-2 underline-offset-4 hover:text-emerald-600"
        >
          Daftar di sini
        </router-link>
      </div>
    </div>
  </div>
</template>
