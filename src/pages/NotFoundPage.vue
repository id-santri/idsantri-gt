<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const kembali = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<template>
  <div
    class="min-h-screen bg-[#1f3b2c] flex items-center justify-center p-4 relative overflow-hidden"
  >
    <!-- Ornamen dekoratif lingkaran senada dengan header aplikasi -->
    <div
      class="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#3a6332]/40 pointer-events-none"
    ></div>
    <div
      class="absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-[#6d9e40]/20 pointer-events-none"
    ></div>

    <!-- Kontainer Kartu Utama -->
    <div
      class="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100"
    >
      <!-- Ikon Ilustrasi 404 -->
      <div
        class="mx-auto mb-5 w-20 h-20 rounded-2xl bg-[#eef4ef] flex items-center justify-center text-[#274837]"
      >
        <svg
          xmlns="http://w3.org"
          class="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <!-- Angka & Judul Error -->
      <span
        class="inline-block px-3.5 py-1 mb-3 text-[30px] font-extrabold tracking-wider uppercase rounded-full bg-[#eef4ef] text-[#274837]"
      >
        Error 404
      </span>
      <h1 class="text-2xl font-bold text-gray-800 mb-2">Halaman Tidak Ditemukan</h1>
      <p class="text-sm text-gray-500 leading-relaxed mb-7">
        Maaf, halaman yang Anda tuju tidak tersedia, telah dipindahkan, atau alamat URL yang
        dimasukkan kurang tepat.
      </p>

      <!-- Tombol Kembali (Gaya senada dengan tombol "← Kembali" di gambar pertama) -->
      <button
        type="button"
        @click="kembali"
        class="w-full inline-flex items-center justify-center gap-2 bg-[#274837] hover:bg-[#1e382b] active:scale-[0.99] text-white font-medium text-sm py-3 px-6 rounded-xl shadow-sm transition-all duration-150 cursor-pointer"
      >
        <svg
          xmlns="http://w3.org"
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Kembali</span>
      </button>
    </div>
  </div>
</template>

<style></style>
