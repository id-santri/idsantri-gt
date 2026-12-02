<script setup>
import { useLaporanStore, useRekapLaporan } from '../stores/data'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
// import Laporan from '../model/Laporan'

// const laporan = ref([])

const store = useLaporanStore()
const rekapStore = useRekapLaporan()
const router = useRouter()

// async function fetchData() {
//   const response = await Laporan.getAll()
//   laporan.value = response.data.laporan
//   console.log('Data rekap laporan berhasil diambil:', response)
// }

onMounted(async () => {
  await rekapStore.getTotalLaporan()
})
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
        </div>

        <!-- LIST KARTU LAPORAN -->
        <div class="space-y-3 w-full">
          <div
            v-for="(item, index) in rekapStore.daftarLaporan"
            :key="index"
            class="flex items-stretch border border-base-content rounded-xl overflow-hidden shadow-sm"
          >
            <!-- Badge Angka Index/ID -->
            <div
              :class="
                item.id == null && item.locked === true
                  ? 'bg-red-500'
                  : item.id == null
                    ? 'bg-yellow-500'
                    : item.locked === true && item.id !== null
                      ? 'bg-green-900'
                      : 'bg-green-600'
              "
              class="w-[12%] max-w-[56px] min-w-[40px] text-white flex items-center justify-center font-bold text-[clamp(14px,3cqw,18px)] flex-shrink-0"
            >
              {{ item.laporan_ke }}
            </div>

            <!-- Isi Konten Laporan -->
            <div class="flex-1 p-3 flex justify-between items-center bg-base-100 min-w-0">
              <div class="truncate pr-4">
                <h3 class="font-bold text-base-content text-[clamp(12px,2.5cqw,16px)] truncate">
                  Laporan Bulan: {{ item.bulan_hijri }}
                </h3>
                <p class="text-[clamp(10px,2cqw,12px)] text-gray-500 font-medium mt-0.5 truncate">
                  Tanggal Lapor : {{ item.tgl_lapor || 'Belum lapor' }}
                </p>
              </div>
              <div class="flex flex-wrap gap-2 items-end justify-end">
                <!-- Tombol Edit -->
                <RouterLink
                  v-if="item.locked === false && item.id"
                  :to="`/form/${item.id}`"
                  class="bg-base-300 hover:bg-gray-300 text-base-content font-semibold text-[clamp(10px,2cqw,12px)] px-4 py-2 rounded-lg transition-colors"
                >
                  Edit
                </RouterLink>
                <!-- Tombol Detail -->
                <RouterLink
                  v-if="item.id"
                  :to="`/laporan/${item.id}`"
                  class="bg-base-300 hover:bg-gray-300 text-base-content font-semibold text-[clamp(10px,2cqw,12px)] px-4 py-2 rounded-lg transition-colors"
                >
                  Detail
                </RouterLink>
                <!-- Tombol Tambah -->
                <RouterLink
                  to="/form"
                  v-if="item.id === null && item.locked === false"
                  class="bg-base-300 hover:bg-gray-300 text-base-content font-semibold text-[clamp(10px,2cqw,12px)] px-4 py-2 rounded-lg transition-colors"
                >
                  Tambah
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p class="text-[clamp(10px,2cqw,12px)] text-gray-500 font-medium mt-3">
            Keterangan warna:
          </p>
          <ul
            class="list-disc list-inside text-[clamp(10px,2cqw,12px)] text-gray-500 font-medium mt-1"
          >
            <li class="text-green-900">HIJAU TUA : sudah dilaporkan & sudah terkunci</li>
            <li class="text-green-600">HIJAU MUDA : sudah dilaporkan & belum terkunci</li>
            <li class="text-yellow-500">KUNING : belum dilaporkan & belum terkunci</li>
            <li class="text-red-500">MERAH : belum dilaporkan & sudah terkunci</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
