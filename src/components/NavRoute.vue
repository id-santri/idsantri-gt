<script setup lang="ts">
import DashboardNavigation from './DashboardNavigation.vue'
</script>

<script setup></script>

<template>
  <section class="fixed bottom-0 left-0 right-0 z-20 flex justify-center pointer-events-none">
    <!-- Container utama -->
    <div class="relative w-full max-w-112.5 h-22 pointer-events-auto">
      <!-- Latar belakang dengan cekungan dalam (62px) & lebar rapat (112px) -->
      <div
        class="absolute bottom-0 left-0 right-0 h-18.5 flex items-stretch drop-shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
      >
        <!-- Bagian Kiri (Beranda) -->
        <div class="flex-1 bg-base-100 rounded-tl-2xl"></div>

        <!-- Bagian Tengah (Cekungan Dalam 62px, Lebar Rapat 112px) -->
        <svg
          width="136"
          height="74"
          viewBox="0 0 136 74"
          fill="none"
          xmlns="http://w3.org"
          class="shrink-0 text-base-100 -mx-px z-10"
        >
          <path
            d="M0 0C14 0 21 7 24 19C29 41 44 56 68 56C92 56 107 41 112 19C115 7 122 0 136 0V74H0V0Z"
            fill="currentColor"
          />
        </svg>

        <!-- Bagian Kanan (PJGT) -->
        <div class="flex-1 bg-base-100 rounded-tr-2xl"></div>
      </div>

      <!-- Isi Menu Navigasi -->
      <nav class="relative z-10 grid grid-cols-3 items-center h-18.5 mt-3.5 px-2">
        <DashboardNavigation to="/dashboard" icon="fa-solid fa-house" label="Beranda" />

        <!-- Tombol 2: Guru Tugas / GT (Jalur '/gt') -->
        <RouterLink to="/gt" class="flex items-center justify-center no-underline -mt-8.5">
          <div
            class="w-15.5 h-15.5 rounded-full bg-linear-to-b from-[#34A853] to-[#1B5E20] flex items-center justify-center shadow-[0_6px_16px_rgba(46,125,50,0.45)] transition-transform active:scale-95"
          >
            <font-awesome-icon icon="fa-solid fa-qrcode" class="text-[28px] text-white" />
          </div>
        </RouterLink>

        <DashboardNavigation to="/pjgt" icon="fa-solid fa-user-shield" label="PJGT" />
      </nav>
    </div>
  </section>
</template>

<style></style>
