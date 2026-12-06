<script setup></script>

<template>
  <section class="fixed bottom-0 left-0 right-0 z-20 flex justify-center pointer-events-none">
    <!-- Container utama -->
    <div class="relative w-full max-w-[450px] h-[88px] pointer-events-auto">
      <!-- Latar belakang dengan cekungan dalam (62px) & lebar rapat (112px) -->
      <div
        class="absolute bottom-0 left-0 right-0 h-[74px] flex items-stretch drop-shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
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
          class="shrink-0 text-base-100 -mx-[1px] z-10"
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
      <nav class="relative z-10 grid grid-cols-3 items-center h-[74px] mt-[14px] px-2">
        <!-- Tombol 1: Beranda / Dashboard (Jalur '/dashboard') -->
        <RouterLink
          to="/dashboard"
          class="flex flex-col items-center justify-center gap-1 no-underline pt-2"
        >
          <font-awesome-icon icon="fa-solid fa-house" class="text-2xl text-primary" />
          <span class="text-primary font-bold text-[13px]">Beranda</span>
        </RouterLink>

        <!-- Tombol 2: Guru Tugas / GT (Jalur '/gt') -->
        <RouterLink to="/gt" class="flex items-center justify-center no-underline -mt-[34px]">
          <div
            class="w-[62px] h-[62px] rounded-full bg-gradient-to-b from-[#34A853] to-[#1B5E20] flex items-center justify-center shadow-[0_6px_16px_rgba(46,125,50,0.45)] transition-transform active:scale-95"
          >
            <font-awesome-icon icon="fa-solid fa-qrcode" class="text-[28px] text-white" />
          </div>
        </RouterLink>

        <!-- Tombol 3: PJGT (Jalur '/pjgt') -->
        <RouterLink
          to="/pjgt"
          class="flex flex-col items-center justify-center gap-1 no-underline pt-2"
        >
          <font-awesome-icon icon="fa-solid fa-user-shield" class="text-2xl text-primary" />
          <span class="text-primary font-bold text-[13px]">PJGT</span>
        </RouterLink>
      </nav>
    </div>
  </section>
</template>

<style></style>
