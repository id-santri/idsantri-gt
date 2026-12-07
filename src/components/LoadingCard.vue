<template>
  <div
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
        {{ message }}
      </p>
      <p class="mt-1 text-xs text-gray-500">Mohon tunggu sebentar</p>
    </div>
  </div>
</template>
<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
})
</script>
<style lang=""></style>
