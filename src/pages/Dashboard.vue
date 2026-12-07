<script setup>
import { computed, onMounted, ref } from 'vue'
import Header from '@/components/HeaderPage.vue'

import { useLaporanStore, useRekapLaporan } from '../stores/data'
import CardGT from '@/components/CardGT.vue'
import Laporan from '@/model/Laporan'
import { notifyError } from '@/utils/notify'
import LoadingIndicator from '@/components/LoadingIndicator.vue'

const store = useLaporanStore()
const rekapStore = useRekapLaporan()
const loading = ref(false)
const laporan = ref([])

const sudahLapor = computed(() => {
  return laporan.value.filter((l) => l.id)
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
onMounted(getLaporan)

onMounted(async () => {
  if (rekapStore.daftarLaporan.length === 0) {
    await rekapStore.getTotalLaporan()
  }
})
</script>

<template>
  <!-- <pre>
    {{ sudahLapor }}
  </pre> -->
  <Header />
  <LoadingIndicator v-if="loading" />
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
      <!-- <div class="dashboard-gradient absolute inset-x-0 top-0 h-[77%]"></div> -->
      <!-- <div
        class="relative z-10 flex-1 px-5 pt-22 pb-6 text-center flex flex-col items-center justify-center"
      ></div> -->
      <!-- Wrapper Kartu Rekap Berlapis -->
      <div
        class="relative z-10 mx-auto w-full flex-1 flex flex-col justify-center px-5 mt-10 text-center"
      >
        <!-- Lapisan Belakang (Efek Tumpukan Kartu Kuning Transparan) -->
        <div
          class="rounded-3xl bg-[#d8e85b]/40 flex flex-col justify-end pb-6 backdrop-blur-sm shadow-lg"
        >
          <!-- Kartu Utama Kuning -->
          <RouterLink
            to="/rekap"
            class="relative overflow-hidden flex items-center justify-between rounded-[20px] dashboard-gradient-card p-5 text-left shadow-md transition-transform active:scale-95"
          >
            <img
              src="@/assets/mds.png"
              alt="Sekolah"
              class="pointer-events-none absolute right-0 bottom-0 h-38 w-auto object-contain opacity-35"
            />
            <div class="relative z-10">
              <!-- Bagian Angka & Lingkaran Progress -->
              <div class="flex items-center gap-3">
                <div
                  class="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#234737]/20 border-t-[#234737] border-r-[#234737]"
                >
                  <span class="text-[32px] font-black leading-none text-[#234737]">
                    {{ laporan.length }}/{{ sudahLapor.length }}
                  </span>
                </div>

                <!-- Badge 'new' di pojok kanan atas -->
                <!-- <span
                  class="absolute right-4 top-4 rounded-full bg-[#234737]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#234737]"
                >
                  new
                </span> -->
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
        <div class="grid grid-cols-3 gap-2 pt-5">
          <RouterLink to="/form" class="flex flex-col items-center text-center">
            <span
              class="mb-1.5 h-13 w-13 sm:h-15 sm:w-15 rounded-full bg-primary flex justify-center items-center"
            >
              <font-awesome-icon
                icon="clipboard-list"
                class="text-lg sm:text-xl text-accent-content"
              />
            </span>
            <span class="whitespace-nowrap text-[11px] font-medium text-base-content"
              >Form Laporan</span
            >
          </RouterLink>

          <RouterLink to="/laporan" class="flex flex-col items-center text-center">
            <span
              class="mb-1.5 h-13 w-13 sm:h-15 sm:w-15 rounded-full bg-primary flex justify-center items-center"
            >
              <font-awesome-icon icon="chart-line" class="text-lg sm:text-xl text-accent-content" />
            </span>
            <span class="whitespace-nowrap text-[11px] font-medium text-base-content"
              >Detail Laporan</span
            >
          </RouterLink>

          <RouterLink to="/surat" class="flex flex-col items-center text-center">
            <span
              class="mb-1.5 h-13 w-13 sm:h-15 sm:w-15 rounded-full bg-primary flex justify-center items-center"
            >
              <font-awesome-icon icon="briefcase" class="text-lg sm:text-xl text-accent-content" />
            </span>
            <span class="whitespace-nowrap text-[11px] font-medium text-base-content"
              >Surat Tugas</span
            >
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style></style>
