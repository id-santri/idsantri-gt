<template>
  <!-- <div
    className="absolute inset-0 z-10 flex items-center justify-center backdrop-blur-[1px] bg-base-100/25"
  >
    <div className="loading loading-ring w-25"></div>
  </div> -->
  <div
    class="fixed inset-0 z-50 flex flex-col items-center justify-center   transition-opacity"
  >
    <div class="flex z-50 flex-col items-center rounded-2xl p-7 shadow-2xl">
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
    </div>
  </div>
</template>
<script>
export default {}
</script>
<style lang=""></style>
