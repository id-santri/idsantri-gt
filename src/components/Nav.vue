<script setup></script>

<template>
  <section class="w-full fixed flex items-center justify-center absolute bottom-0 z-20">
    <!-- Memperbaiki format tinggi h-[80px] dan max-w-[450px] menggunakan kurung siku standar Tailwind -->
    <nav
      class="absolute max-w-109.5 left-1/2 -translate-x-1/2 bottom-0 z-20 grid h-[60px] grid-cols-3 bg-base-300 px-2 pt-2 w-full"
    >
      <!-- Tombol 1: Beranda / Dashboard (Jalur '/dashboard') -->
      <RouterLink
        to="/dashboard"
        class="flex flex-col items-center justify-center gap-1 text-[9px] no-underline"
      >
        <font-awesome-icon icon="fa-solid fa-house" class="text-2xl text-primary" />
        <span class="text-primary font-bold text-[13px]">Beranda</span>
      </RouterLink>

      <!-- Tombol 2: Guru Tugas / GT (Jalur '/gt') -->
      <RouterLink to="/gt" class="flex items-center justify-center no-underline -mt-8">
        <div
          class="w-16 h-16 rounded-full bg-[#659E5C] flex items-center justify-center shadow-lg border-4 border-base-300"
        >
          <font-awesome-icon icon="fa-solid fa-qrcode" class="text-2xl text-black" />
        </div>
      </RouterLink>

      <!-- Tombol 3: PJGT (Jalur '/pjgt') -->
      <RouterLink
        to="/pjgt"
        class="flex flex-col items-center justify-center gap-1 text-[9px] no-underline"
      >
        <font-awesome-icon icon="fa-solid fa-user-shield" class="text-2xl text-primary" />
        <span class="text-primary font-bold text-[13px]">PJGT</span>
      </RouterLink>
    </nav>
  </section>
</template>

<style></style>
