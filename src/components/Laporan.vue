<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useRekapLaporan } from '../stores/data'

const route = useRoute()
const router = useRouter()
const store = useRekapLaporan()

// Ambil data detail dari state detailLaporan di store
const detail = computed(() => store.detailLaporan)

// Fungsi untuk memuat detail laporan
const muatDetail = async () => {
  if (route.params.id) {
    // 1. Jika dibuka dari Rekap (/laporan/3), fetch detail berdasarkan ID
    await store.getDetailLaporan(route.params.id)
  } else {
    // 2. Jika dibuka dari Dashboard (/laporan) tanpa ID, cari ID terbaru dulu
    if (!store.daftarLaporan || store.daftarLaporan.length === 0) {
      await store.getTotalLaporan()
    }
    const validList = store.daftarLaporan.filter((item) => item.id !== null)
    if (validList.length > 0) {
      const terbaru = [...validList].sort((a, b) => b.id - a.id)[0]
      await store.getDetailLaporan(terbaru.id)
    }
  }
}

// Jalankan saat halaman pertama kali dibuka
onMounted(() => {
  muatDetail()
})

const detailRekap = computed(() => {
  const list = store.daftarLaporan
  if (!list || list.length === 0) return null

  // 1. Jika dibuka dari halaman Rekap (/laporan/12), cari sesuai ID
  if (route.params.id) {
    return list.find((item) => Number(item.id) === Number(route.params.id))
  }

  // 2. Jika dibuka dari Dashboard (/laporan), ambil laporan dengan ID terbaru (terbesar)
  return [...list].sort((a, b) => b.id - a.id)[0]
})

// Jika halaman di-refresh langsung di URL detail dan store kosong,
// pastikan data rekap di-fetch ulang terlebih dahulu
// onMounted(async () => {
//   if ((!store.daftarLaporan || store.daftarLaporan.length === 0) && store.getTotalLaporan) {
//     await store.getTotalLaporan()
//   }
// })

// Helper untuk format rupiah
const formatRupiah = (angka) => {
  if (!angka) return 'Rp 0'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka)
}

const formatTanggal = (tanggal) => {
  if (!tanggal) return '-'
  const date = new Date(tanggal)
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <section class="mx-auto min-h-screen max-w-106.5 bg-base-100 pb-12 pt-6">
    <div class="px-2.5 pb-5 pt-3.25">
      <div
        class="card p-2.5 min-h-screen pt-10 pb-20 mt-7 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
      >
        <!-- Header & Tombol Kembali -->
        <div class="flex justify-between items-center gap-3 w-full">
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
          <h2 class="text-lg font-bold text-base-content">Detail Laporan</h2>
        </div>

        <!-- Konten Detail jika data ditemukan -->
        <div v-if="detail" class="space-y-3 items-centerjustify-center w-full">
          <!-- 1. Info Utama -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm flex justify-between items-center">
            <div>
              <span class="text-xs text-gray-500">Periode Laporan</span>
              <h3 class="text-base font-bold text-primary">{{ detailRekap.bulan_hijri }}</h3>
              <span class="text-xs text-gray-500">Tanggal Laporan</span>
              <p class="text-[11px] text-gray-400 mt-0.5">{{ formatTanggal(detail.created_at) }}</p>
            </div>
            <div class="text-right">
              <span class="badge badge-sm" :class="detail.locked ? 'badge-error' : 'badge-success'">
                {{ detail.locked ? 'Terkunci' : 'Terbuka' }}
              </span>
              <p class="text-xs text-gray-500 mt-1">ID: #{{ detail.id }}</p>
            </div>
          </div>

          <!-- 2. Tugas Mengajar (Wali Kelas & Guru Fan) -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">Tugas Mengajar</h4>

            <!-- Wali Kelas -->
            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Wali Kelas:</p>
              <div v-if="detail.wali_kelas?.length" class="space-y-1">
                <div
                  v-for="(wk, index) in detail.wali_kelas"
                  :key="index"
                  class="text-xs bg-base-200 px-3 py-1.5 rounded-lg flex justify-between"
                >
                  <span>{{ wk.tingkat }} - Kelas {{ wk.kelas }}</span>
                  <span class="font-medium">{{ wk.sex_murid }}</span>
                </div>
              </div>
              <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p>
            </div>

            <!-- Guru Fan -->
            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Guru Fan:</p>
              <div v-if="detail.guru_fan?.length" class="space-y-1">
                <div
                  v-for="(gf, index) in detail.guru_fan"
                  :key="index"
                  class="text-xs bg-base-200 px-3 py-1.5 rounded-lg flex justify-between"
                >
                  <span>{{ gf.tingkat }} - Kelas {{ gf.kelas }}</span>
                  <span class="font-medium">{{ gf.sex_murid }}</span>
                </div>
              </div>
              <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p>
            </div>
          </div>

          <!-- 3. Absensi -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm">
            <h4 class="font-bold text-sm border-b pb-1.5 mb-2">Rekap Absensi</h4>
            <div class="grid grid-cols-2 gap-2 text-center">
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Sakit</span>
                <span class="font-bold text-base">{{ detail.absen?.sakit ?? 0 }} Hari</span>
              </div>
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Izin</span>
                <span class="font-bold text-base">{{ detail.absen?.izin ?? 0 }} Hari</span>
              </div>
            </div>
          </div>

          <!-- 4. Bisyarah -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-1.5">
            <h4 class="font-bold text-sm border-b pb-1.5 mb-2">Bisyarah</h4>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500">Nominal Diterima</span>
              <span class="font-bold">{{ formatRupiah(detail.bisyarah?.nominal) }}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500">Tanggal Terima</span>
              <span>{{ detail.bisyarah?.tgl_terima || '-' }}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-500">Status Waktu</span>
              <span
                :class="
                  detail.bisyarah?.tepat_waktu
                    ? 'text-success font-semibold'
                    : 'text-error font-semibold'
                "
              >
                {{ detail.bisyarah?.tepat_waktu ? 'Tepat Waktu' : 'Terlambat' }}
              </span>
            </div>
          </div>

          <!-- 5. Kegiatan & Hubungan -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-2">
            <h4 class="font-bold text-sm border-b pb-1.5">Kegiatan & Hubungan</h4>
            <div class="grid grid-cols-2 gap-y-1.5 text-xs">
              <span class="text-gray-500">Kegiatan Al-Qur'an:</span>
              <span class="font-semibold text-right">{{ detail.kegiatan?.quran }}</span>

              <span class="text-gray-500">Kegiatan Kitab:</span>
              <span class="font-semibold text-right">{{ detail.kegiatan?.kitab }}</span>

              <span class="text-gray-500">Hubungan dengan PJGT:</span>
              <span class="font-semibold text-right">{{ detail.hubungan?.pjgt }}</span>

              <span class="text-gray-500">Hubungan dengan Guru:</span>
              <span class="font-semibold text-right">{{ detail.hubungan?.guru }}</span>
            </div>
          </div>

          <!-- 6. Usul & Saran -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm">
            <h4 class="font-bold text-sm border-b pb-1.5 mb-2">Usul & Saran</h4>
            <p class="text-xs text-gray-700 leading-relaxed">
              "{{ detail.usul_saran || 'Tidak ada usul atau saran.' }}"
            </p>
          </div>
        </div>

        <!-- Jika data tidak ditemukan / loading -->
        <div v-else class="bg-base-100 p-8 rounded-xl text-center shadow-sm">
          <p class="text-sm text-gray-500">Data laporan tidak ditemukan atau sedang dimuat...</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
