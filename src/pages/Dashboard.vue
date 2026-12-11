<script setup>
import { computed, onMounted, ref } from 'vue'
import Header from '@/components/HeaderPage.vue'

import { useRekapLaporan } from '../stores/rekap'
import CardGT from '@/components/CardGT.vue'
import Laporan from '@/model/Laporan'
import { notifyError } from '@/utils/notify'
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import DashboardNavigation from '@/components/DashboardNavigation.vue'

const rekapStore = useRekapLaporan()
const loading = ref(false)
const laporan = ref([])

// 1. Mengambil data dari halaman Rekap (rekapStore)
const totalRekap = computed(() => rekapStore.daftarLaporan || [])

// 2. Filter array yang id-nya tidak null (serta tidak undefined/kosong)
const sudahLapor = computed(() => {
  return totalRekap.value.filter((item) => item.id !== null && item.id !== undefined)
})

// 3. Menghitung persentase progres (0 - 100)
const progressPercent = computed(() => {
  if (totalRekap.value.length === 0) return 0
  return Math.round((sudahLapor.value.length / totalRekap.value.length) * 100)
})

// 4. Konfigurasi Lingkaran SVG (Ukuran 84x84px / h-21 w-21, ketebalan stroke 8)
const radius = 36
const circumference = 2 * Math.PI * radius
const strokeDashoffset = computed(() => {
  return circumference - (progressPercent.value / 100) * circumference
})

async function getLaporan() {
  try {
    loading.value = true

    const response = await Laporan.getAll()
    if (response) {
      laporan.value = response.data.laporan
    }
  } catch (error) {
    notifyError(error.message)
    // console.log(error.message)
  } finally {
    loading.value = false
  }
}
onMounted(async () => {
  getLaporan()
  if (rekapStore.daftarLaporan.length === 0) {
    await rekapStore.getTotalLaporan()
  }
})
</script>

<template>
  <Header />
  <main class="flex items-center justify-center bg-base-100 text-ugt-ink">
    <section
      class="bg-linear-to-b from-green-900 to-green-500 relative mx-auto h-dvh max-w-109.5 w-full flex flex-col justify-between overflow-hidden"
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

      <!-- Wrapper Kartu Rekap Berlapis -->
      <div
        class="relative z-10 mx-auto w-full flex-1 flex flex-col justify-center px-5 mt-15 text-center"
      >
        <!-- Lapisan Belakang (Efek Tumpukan Kartu Kuning Transparan) -->
        <div
          class="rounded-3xl bg-[#d8e85b]/40 flex flex-col justify-end pb-6 backdrop-blur-sm shadow-lg"
        >
          <LoadingIndicator v-if="loading" />
          <!-- Kartu Utama Kuning -->
          <RouterLink
            to="/laporan"
            class="relative overflow-hidden flex items-center justify-between rounded-[20px] bg-[#a2cb1c] p-5 text-left shadow-md transition-transform active:scale-95"
          >
            <img
              src="@/assets/mds.png"
              alt="Sekolah"
              class="pointer-events-none absolute right-0 bottom-0 h-38 w-auto object-contain opacity-35"
            />
            <div class="relative z-10">
              <!-- Bagian Angka & Lingkaran Progress -->
              <div class="flex items-center gap-3">
                <div class="relative flex h-21 w-21 items-center justify-center">
                  <!-- Lingkaran SVG Progress -->
                  <svg class="h-full w-full -rotate-90 transform" viewBox="0 0 84 84">
                    <!-- Jalur Belakang (Track) -->
                    <circle
                      cx="42"
                      cy="42"
                      :r="radius"
                      fill="transparent"
                      stroke="currentColor"
                      stroke-width="8"
                      class="text-[#234737]/20"
                    />
                    <!-- Garis Progress Dinamis -->
                    <circle
                      cx="42"
                      cy="42"
                      :r="radius"
                      fill="transparent"
                      stroke="currentColor"
                      stroke-width="8"
                      stroke-linecap="round"
                      :stroke-dasharray="circumference"
                      :stroke-dashoffset="strokeDashoffset"
                      class="text-[#234737] transition-all duration-700 ease-out drop-shadow-sm"
                    />
                  </svg>

                  <!-- Teks Angka & Persentase di Tengah -->
                  <div class="absolute inset-0 flex flex-col items-center justify-center pt-0.5">
                    <span class="text-[20px] font-black leading-none tracking-tight text-[#234737]">
                      {{ sudahLapor.length
                      }}<span class="text-[15px] font-bold opacity-75"
                        >/{{ totalRekap.length }}</span
                      >
                    </span>
                    <span
                      class="mt-1 rounded-full bg-[#234737]/15 px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-[#234737]"
                    >
                      {{ progressPercent }}%
                    </span>
                  </div>
                </div>
              </div>

              <p class="mt-3 uppercase font-extrabold text-[15px] text-[#1c382d]">Rekap</p>
              <p class="mt-0.5 leading-tight font-semibold text-[12px] text-[#1c382d]/80">
                Laporan Bulanan Guru Tugas
              </p>
            </div>

            <!-- Ikon Panah Kanan -->
            <div class="text-[#234737] relative z-10">
              <svg
                xmlns="http://w3.org"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </RouterLink>
        </div>
      </div>

      <div
        class="relative z-10 mt-24 rounded-t-4xl bg-primary-content px-5 pt-4 pb-24 shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
      >
        <div
          class="-mt-25 rounded-3xl shadow-[0_12px_28px_-4px_rgba(0,0,0,0.35)] ring-1 ring-white/15"
        >
          <CardGT />
        </div>
        <div class="flex justify-between items-center gap-2 pt-5 px-4">
          <DashboardNavigation to="/lapor" icon="clipboard-list" label="Form" />
          <DashboardNavigation to="/laporan" icon="chart-line" label="Detail Laporan" />
          <DashboardNavigation to="/sertifikat" icon="briefcase" label="Sertifikat" />
        </div>
      </div>
    </section>
  </main>
</template>

<style></style>
