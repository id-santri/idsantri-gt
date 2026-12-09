<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <!-- HEADER -->
  <div class="flex items-baseline">
    <button
      @click="router.back()"
      type="button"
      class="bg-primary hover:bg-[#152a21] text-white text-[clamp(10px,2cqw,12px)] font-semibold px-4 py-2 rounded-lg flex items-center gap-1 transition duration-200 cursor-pointer"
    >
      <svg xmlns="http://w3.org" viewBox="0 0 20 20" fill="currentColor" class="size-4">
        <path
          fill-rule="evenodd"
          d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
          clip-rule="evenodd"
        />
      </svg>
      Kembali
    </button>
  </div>
  <!-- <h2 class="text-lg font-bold text-base-content"">Rekap Laporan</h2> -->
</template>

<style></style>
