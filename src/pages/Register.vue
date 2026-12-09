<script setup>
import LoadingCard from '@/components/LoadingCard.vue'
import Auth from '@/model/Auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'

const id_gt = ref('')
const otp_request = ref('')
const email = ref('')
// const termsAccepted = ref(false)
// const loading = ref(false)
const isLoading = ref(false) // State untuk menandai status loading

const router = useRouter()

// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const handleRegister = async () => {
  // if (!termsAccepted.value) {
  //   toast('Anda harus menyetujui Syarat dan Ketentuan.', {
  //     type: 'error',
  //     position: 'top-center',
  //     dangerouslyHTMLString: true,
  //   })
  //   return
  // }
  // 1. Bungkus data menjadi satu objek
  const dataRegister = {
    gt_id: Number(id_gt.value),
    otp: otp_request.value,
    email: email.value,
  }
  isLoading.value = true
  try {
    // const response = await delay(0) // Tambahkan delay 1 detik
    const response = await Auth.register(dataRegister.gt_id, dataRegister.otp, dataRegister.email)

    console.log('Response dari API:', response)
    // alert(response?.message || 'Registrasi berhasil! Silakan Login.')
    toast(response?.message || 'Berhasil registrasi! Silakan Login.', {
      type: 'info',
      position: 'top-center',
      dangerouslyHTMLString: true,
    })
    // arahkan ke halaman request otp
    await router.push('/login')
  } catch (error) {
    toast(error.message || 'Terjadi kesalahan saat registrasi.', {
      type: 'error',
      position: 'top-center',
      dangerouslyHTMLString: true,
    })
    // console.error('Terjadi kesalahan saat registrasi:', error)
  } finally {
    isLoading.value = false
  }

  console.log('Data Registrasi:', dataRegister)

  // Simpan ke Local Storage browser
  localStorage.setItem('data_registrasi', JSON.stringify(dataRegister))

  // alert('Data berhasil disimpan ke Local Storage!')
  // Tambahkan logika API registrasi Anda di sini
}

// console.log('ID Guru Tugas:', id_gt.value)
// console.log('Kode OTP:', otp_request.value)
// console.log('Alamat Email:', email.value)
</script>

<template>
  <!-- Tampilan Loading (Tetap sama) -->
  <loading-card message="Memproses Registrasi..." v-if="isLoading" />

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

    <!-- Bagian Atas / Header Hijau (Lebih Ringkas agar 3 Input Muat Tanpa Scroll) -->
    <div
      class="relative z-10 flex flex-1 flex-col justify-center px-6 pt-3 pb-2 text-left text-white"
    >
      <div class="mb-2 flex items-center gap-3">
        <!-- Logo Kecil dalam Glass Badge -->
        <div
          class="mb-4 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/25 bg-white/15 p-3 shadow-lg backdrop-blur-md"
        >
          <div class="flex h-full w-full items-center justify-center rounded-xl bg-white p-1">
            <img src="../assets/logo-bg.png" alt="Logo" class="h-full w-full object-contain" />
          </div>
        </div>
      </div>

      <h2 class="text-2xl font-bold tracking-tight text-white">Registrasi Akun</h2>
      <p class="mt-0.5 text-xs text-[13px] leading-relaxed text-emerald-100/90">
        Menjadi bagian dari Guru Tugas PP. Syaichona Moh. Cholil Bangkalan
      </p>
      <img
        src="@/assets/mds.png"
        alt="Sekolah"
        class="pointer-events-none absolute right-0 -bottom-3 -z-10 h-44 w-auto object-contain opacity-25 mix-blend-luminosity"
      />
    </div>

    <!-- Bagian Bawah: Kartu Form Putih Melengkung (Bottom Sheet) -->
    <div
      class="relative z-20 flex flex-col justify-between rounded-t-[32px] bg-primary-content px-6 pt-5 pb-5 shadow-[0_-10px_30px_rgba(0,0,0,0.15)]"
    >
      <!-- Form Utama (Tetap memakai @submit.prevent="handleRegister") -->
      <form @submit.prevent="handleRegister" class="space-y-3">
        <!-- 1. Input ID Guru Tugas -->
        <div>
          <label class="mb-1 block text-left text-xs font-bold text-base-content">
            ID Guru Tugas
          </label>
          <div class="relative flex items-center">
            <!-- Ikon Kartu ID -->
            <span class="pointer-events-none absolute left-3.5 text-gray-400">
              <svg
                xmlns="http://w3.org"
                class="h-4.5 w-4.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                />
              </svg>
            </span>
            <input
              v-model="id_gt"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              @input="id_gt = id_gt.replace(/\D/g, '')"
              required
              placeholder="Masukkan ID Guru Tugas"
              class="w-full rounded-xl border border-transparent bg-base-300 py-2.5 pr-4 pl-10 text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#10b981] focus:bg-white focus:ring-4 focus:ring-[#10b981]/15 focus:outline-none"
            />
          </div>
        </div>

        <!-- 2. Input Kode OTP (Sesuaikan v-model jika nama variabel di script berbeda) -->
        <div>
          <label class="mb-1 block text-left text-xs font-bold text-base-content"> Kode OTP </label>
          <div class="relative flex items-center">
            <!-- Ikon Perisai / OTP -->
            <span class="pointer-events-none absolute left-3.5 text-gray-400">
              <svg
                xmlns="http://w3.org"
                class="h-4.5 w-4.5"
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
              v-model="otp_request"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              @input="otp_request = otp_request.replace(/\D/g, '')"
              required
              placeholder="Masukkan Kode OTP"
              class="w-full rounded-xl border border-transparent bg-base-300 py-2.5 pr-4 pl-10 text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#10b981] focus:bg-white focus:ring-4 focus:ring-[#10b981]/15 focus:outline-none"
            />
          </div>
        </div>

        <!-- 3. Input Alamat Email (Sesuaikan v-model jika nama variabel di script berbeda) -->
        <div>
          <label class="mb-1 block text-left text-xs font-bold text-base-content">
            Alamat Email
          </label>
          <div class="relative flex items-center">
            <!-- Ikon Amplop -->
            <span class="pointer-events-none absolute left-3.5 text-gray-400">
              <svg
                xmlns="http://w3.org"
                class="h-4.5 w-4.5"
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
              required
              placeholder="nama@email.com"
              class="w-full rounded-xl border border-transparent bg-base-300 py-2.5 pr-4 pl-10 text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#10b981] focus:bg-white focus:ring-4 focus:ring-[#10b981]/15 focus:outline-none"
            />
          </div>
        </div>

        <!-- Tombol Submit -->
        <button
          type="submit"
          :disabled="isLoading"
          class="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#bef264] via-[#84cc16] to-[#34d399] py-3 text-sm font-bold text-emerald-950 shadow-lg shadow-lime-500/25 transition-all hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
        >
          <span>Register GT</span>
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
      </form>

      <!-- Bagian Footer / Navigasi Pindah Halaman -->
      <div class="mt-4 text-center text-sm text-base-content">
        Sudah registrasi akun?
        <router-link
          to="/login"
          class="font-bold text-accent-content underline decoration-[#84cc16] decoration-2 underline-offset-4 hover:text-emerald-600"
        >
          Masuk di sini
        </router-link>
      </div>
    </div>
  </div>
</template>
