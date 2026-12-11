<script setup>
import { useRekapLaporan } from '../stores/rekap'
import { useRouter, useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { formatTanggal } from '@/utils/format'
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import TombolKembali from '@/components/TombolKembali.vue'
import { storeToRefs } from 'pinia'

const rekapStore = useRekapLaporan()
const { loading } = storeToRefs(rekapStore)
const router = useRouter()
const route = useRoute()
// const loading = ref(false) // Tambahkan state loading untuk menampilkan indikator saat memuat data

const getBadgeColor = (item) => {
  // 1. Jika id = null (belum melapor), cek berdasarkan status
  if (item.id === null) {
    if (item.status === 'not yet') return 'bg-gray-500'
    if (item.status === 'open') return 'bg-yellow-400'
    if (item.status === 'passed') return 'bg-red-500'
    return 'bg-gray-500' // fallback jika ada status lain
  }

  // 2. Jika id !== null (sudah melapor), cek berdasarkan locked
  return item.locked ? 'bg-green-800' : 'bg-green-600'
}

onMounted(async () => {
  await rekapStore.getTotalLaporan()

  // 2. Jika mode tambah, cari item berdasarkan config_id dari URL (misal: '1447-1448-03')
  if (route.query.mode === 'tambah') {
    const targetItem = rekapStore.daftarLaporan.find((item) => item.config_id === route.params.id)

    if (targetItem) {
      // Sesuaikan dengan v-model pada input/select Laporan Bulan di Form.vue Anda:
      // Jika v-model menyimpan nama bulan (misal "Safar"):
      form.bulan = targetItem.bulan_hijri // atau targetItem.bulan

      // ATAU jika v-model <select> menyimpan nomor bulan (misal 2):
      // form.bulan = targetItem.no_bulan; // sesuaikan nama properti nomor di daftarLaporan
    }
  }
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
              <h2>Rekap Laporan</h2>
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
                :class="getBadgeColor(item)"
                class="w-[12%] max-w-[56px] min-w-[40px] text-white flex items-center justify-center font-bold text-[clamp(14px,3cqw,18px)] flex-shrink-0"
              >
                {{ item.laporan_ke }}
              </div>

              <!-- Isi Konten Laporan -->
              <div class="flex-1 p-3 flex justify-between items-center min-w-0">
                <div class="truncate pr-4">
                  <h3 class="font-bold text-base-content text-[clamp(12px,2.5cqw,16px)] truncate">
                    Laporan Bulan: {{ item.bulan_hijri }}
                  </h3>
                  <p class="text-[clamp(10px,2cqw,12px)] text-gray-500 font-medium mt-0.5 truncate">
                    Tanggal Lapor : {{ formatTanggal(item.tgl_lapor) || 'Belum lapor' }}
                  </p>
                </div>
                <div class="flex flex-wrap gap-2 items-end justify-end">
                  <!-- Tombol Edit -->
                  <RouterLink
                    v-if="item.locked === false && item.id"
                    :to="`/lapor/${item.id}`"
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
                    :to="`/lapor/${item.config_id}?mode=tambah`"
                    v-if="item.id === null && item.locked === false && item.status === 'open'"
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
              <li class="text-green-900">HIJAU TUA : sudah lapor & terkunci</li>
              <li class="text-green-600">HIJAU MUDA : sudah lapor & belum terkunci</li>
              <li class="text-yellow-500">KUNING : belum lapor & belum terkunci</li>
              <li class="text-red-500">MERAH : belum lapor & terkunci</li>
              <li class="text-gray-500">ABU-ABU : belum waktunya lapor & masih terkunci</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
