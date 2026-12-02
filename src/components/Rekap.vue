<script setup>
import { useLaporanStore } from '../stores/data'
import { useRouter } from 'vue-router'

const store = useLaporanStore()
const router = useRouter()
</script>

<template>
  <section class="mx-auto min-h-screen max-w-106.5 bg-base-300 pb-12 pt-6">
    <div class="px-0.5 pb-5 pt-3.25">
      <div
        class="card p-2.5 min-h-screen pt-10 pb-20 mt-3 mb-6 relative bg-base-100 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
      >
        <!-- HEADER -->
        <h1 class="text-[clamp(16px,4cqw,24px)] font-bold text-base-content">Rekap Laporan</h1>
        <div class="flex justify-between items-center mb-6 w-full">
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

          <!-- Tombol Tambah -->
          <RouterLink to="/form">
            <button
              class="bg-primary hover:bg-[#152a21] text-white text-[clamp(10px,2cqw,12px)] font-semibold px-4 py-2 rounded-lg flex items-center gap-1 transition duration-200 cursor-pointer"
            >
              <span>+</span> Tambah
            </button>
          </RouterLink>
        </div>

        <!-- LIST KARTU LAPORAN -->
        <div class="space-y-3 w-full">
          <div
            v-for="laporan in store.daftarLaporan"
            :key="laporan.id"
            class="flex items-stretch border border-base-content rounded-xl overflow-hidden shadow-sm"
          >
            <!-- Badge Angka Index/ID -->
            <div
              class="w-[12%] max-w-[56px] min-w-[40px] bg-primary text-white flex items-center justify-center font-bold text-[clamp(14px,3cqw,18px)] flex-shrink-0"
            >
              {{ laporan.id }}
            </div>

            <!-- Isi Konten Laporan -->
            <div class="flex-1 p-3 flex justify-between items-center bg-base-100 min-w-0">
              <div class="truncate pr-4">
                <h3 class="font-bold text-base-content text-[clamp(12px,2.5cqw,16px)] truncate">
                  Laporan Bulan: {{ laporan.config_id }}
                </h3>
                <p class="text-[clamp(10px,2cqw,12px)] text-gray-500 font-medium mt-0.5 truncate">
                  {{ laporan.created_at }}
                </p>
              </div>

              <!-- Tombol Detail -->
              <RouterLink
                :to="`/laporan/${laporan.id}`"
                class="bg-base-300 hover:bg-gray-300 text-base-content font-semibold text-[clamp(10px,2cqw,12px)] px-4 py-2 rounded-lg transition-colors"
              >
                Detail
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
