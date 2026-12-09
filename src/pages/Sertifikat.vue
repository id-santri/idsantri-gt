<script setup>
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import { ref, onMounted } from 'vue'
import TombolKembali from '@/components/TombolKembali.vue'

const loading = ref(true)

onMounted(() => {
  // Simulasi loading
  setTimeout(() => {
    loading.value = false
  }, 1000)
})
</script>

<template>
  <section>
    <LoadingIndicator v-if="loading" />
    <div
      class="relative mx-auto my-0 flex max-w-109.5 flex-col justify-between overflow-hidden bg-linear-to-b from-green-900 to-green-500 font-sans shadow-xl"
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
      <div
        class="relative z-10 mt-20 pt-3 px-2.5 pb-17 rounded-t-2xl bg-primary-content shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
      >
        <div
          class="card min-h-screen pt-3 px-2.5 pb-17 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
        >
          <!-- HEADER -->
          <div class="flex justify-between items-center gap-3 w-full">
            <TombolKembali />
            <div
              class="w-full text-center bg-base-100 px-4 py-2 rounded-lg border border-dashed border-gray-300"
            >
              <h2>Sertifikat</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
