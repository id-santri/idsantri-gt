<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRekapLaporan } from '../stores/rekap'
import LoadingIndicator from '@/components/LoadingIndicator.vue'

const route = useRoute()
const router = useRouter()
const store = useRekapLaporan()
const loading = ref(false)

// Ambil data detail dari state detailLaporan di store
const detail = computed(() => store.detailLaporan)

// Fungsi untuk memuat detail laporan
const muatDetail = async () => {
  try {
    loading.value = true
    if (route.params.id) {
      // Jika dibuka dari Rekap (/laporan/3), fetch detail berdasarkan ID
      await store.getDetailLaporan(route.params.id)
    } else {
      // Jika dibuka dari Dashboard (/laporan) tanpa ID, cari ID terbaru dulu
      if (!store.daftarLaporan || store.daftarLaporan.length === 0) {
        await store.getTotalLaporan()
      }
      const validList = store.daftarLaporan.filter((item) => item.id !== null)
      if (validList.length > 0) {
        const terbaru = [...validList].sort((a, b) => b.id - a.id)[0]
        await store.getDetailLaporan(terbaru.id)
      }
    }
  } catch (error) {
    console.error('Gagal memuat detail laporan:', error)
  } finally {
    loading.value = false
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
  <section ">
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
        class="relative z-10 mt-20 pt-3 px-2.5 pb-17 rounded-t-2xl bg-primary-content  shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
      >
      <div
        class="card p-2.5 min-h-screen  pb-20 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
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

          <!-- 2. Tugas Mengajar Diniyah -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">DINIYAH</h4>

            <!-- Wali Kelas -->
            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Tugas Mengajar:</p>
              <div v-if="detail.diniyah_mengajar?.length" class="space-y-1">
                <div
                  v-for="(wk, index) in detail.diniyah_mengajar"
                  :key="index"
                  class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
                >
                  <div class="flex justify-between items-center">
                    <span class="flex font-medium">Status: </span>
                    <p>
                      {{ wk.status }}
                    </p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Tingkat: </span>
                    <p>{{ wk.tingkat }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Kelas: </span>
                    <p>{{ wk.kelas }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium"> Jenis Kelamin Murid: </span>
                    <p>{{ wk.sex_murid }}</p>
                  </div>
                </div>
              </div>
              <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p>
            </div>

            <!-- Bisyarah Diniyah -->
            <div class="space-y-1">
              <p class="text-xs font-semibold text-gray-500 mb-1">Bisyarah Diniyah:</p>
              <div
                class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
              >
                <div class="flex justify-between items-center">
                  <span class="font-medium">Nominal Diterima</span>
                  <span class="font-bold">{{
                    formatRupiah(detail.diniyah_bisyarah?.nominal)
                  }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="font-medium">Tanggal Terima</span>
                  <span>{{ detail.diniyah_bisyarah?.tgl_terima || '-' }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="font-medium">Status Waktu</span>
                  <span
                    :class="
                      detail.diniyah_bisyarah?.tepat_waktu
                        ? 'text-success font-semibold'
                        : 'text-error font-semibold'
                    "
                  >
                    {{ detail.diniyah_bisyarah?.tepat_waktu ? 'Tepat Waktu' : 'Terlambat' }}
                  </span>
                </div>
              </div>
              <!-- <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p> -->
            </div>
          </div>
          <!-- 2. Tugas Mengajar Formal -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">FORMAL</h4>

            <!-- Wali Kelas -->
            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Tugas Mengajar:</p>
              <div v-if="detail.formal_mengajar?.length" class="space-y-1">
                <div
                  v-for="(wk, index) in detail.formal_mengajar"
                  :key="index"
                  class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
                >
                  <div class="flex justify-between items-center">
                    <span class="flex font-medium">Status: </span>
                    <p>
                      {{ wk.status }}
                    </p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Tingkat: </span>
                    <p>{{ wk.tingkat }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Kelas: </span>
                    <p>{{ wk.kelas }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium"> Jenis Kelamin Murid: </span>
                    <p>{{ wk.sex_murid }}</p>
                  </div>
                </div>
              </div>
              <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p>
            </div>

            <!-- Bisyarah Formal-->
            <div class="space-y-1">
              <p class="text-xs font-semibold text-gray-500 mb-1">Bisyarah Formal:</p>
              <div
                class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
              >
                <div class="flex justify-between items-center">
                  <span class="font-medium">Nominal Diterima</span>
                  <span class="font-bold">{{ formatRupiah(detail.formal_bisyarah?.nominal) }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="font-medium">Tanggal Terima</span>
                  <span>{{ detail.formal_bisyarah?.tgl_terima || '-' }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="font-medium">Status Waktu</span>
                  <span
                    :class="
                      detail.formal_bisyarah?.tepat_waktu
                        ? 'text-success font-semibold'
                        : 'text-error font-semibold'
                    "
                  >
                    {{ detail.formal_bisyarah?.tepat_waktu ? 'Tepat Waktu' : 'Terlambat' }}
                  </span>
                </div>
              </div>
              <!-- <p v-else class="text-xs text-gray-400 italic">- Tidak ada data -</p> -->
            </div>
          </div>

          <!-- 4. Kegiatan Tambahan -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">KEGIATAN TAMBAHAN</h4>

            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Kegiatan:</p>
              <div class="space-y-1">
                <div
                  class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
                >
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Quran: </span>
                    <p>{{ detail.kegiatan_tambahan.quran }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Kitab: </span>
                    <p>{{ detail.kegiatan_tambahan.kitab }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Imam Maktubah: </span>
                    <p>{{ detail.kegiatan_tambahan.imam_maktubah }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Imam Jumat: </span>
                    <p>{{ detail.kegiatan_tambahan.imam_jumat }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 4. Fasilitas -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">FASILITAS</h4>

            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Fasilitas:</p>
              <div class="space-y-1">
                <div
                  class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
                >
                  <div class="flex justify-between items-center">
                    <span class="font-medium">MCK: </span>
                    <p>{{ detail.fasilitas.mck }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Makan: </span>
                    <p>{{ detail.fasilitas.makan }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Kamar: </span>
                    <p>{{ detail.fasilitas.kamar }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 4. Hubungan -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm space-y-3">
            <h4 class="font-bold text-sm border-b pb-1.5">HUBUNGAN SOSIAL</h4>

            <div>
              <p class="text-xs font-semibold text-gray-500 mb-1">Hubungan:</p>
              <div class="space-y-1">
                <div
                  class="text-xs gap-2 bg-base-200 px-3 py-1.5 rounded-lg flex flex-col justify-between"
                >
                  <div class="flex justify-between items-center">
                    <span class="font-medium">PJGT: </span>
                    <p>{{ detail.hubungan.pjgt }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Guru: </span>
                    <p>{{ detail.hubungan.guru }}</p>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="font-medium">Tuan Rumah: </span>
                    <p>{{ detail.hubungan.tuan_rumah }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 3. Absensi -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm">
            <h4 class="font-bold text-sm border-b pb-1.5 mb-2">Rekap Absensi</h4>
            <div class="grid grid-cols-2 gap-2 text-center">
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Sakit</span>
                <span class="font-bold text-base">{{ detail.absensi?.sakit ?? 0 }} Hari</span>
              </div>
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Pergi Izin</span>
                <span class="font-bold text-base">{{ detail.absensi?.pergi_izin ?? 0 }} Hari</span>
              </div>
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Pergi Tidak Izin</span>
                <span class="font-bold text-base"
                  >{{ detail.absensi?.pergi_tidak_izin ?? 0 }} Hari</span
                >
              </div>
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Pulang Izin</span>
                <span class="font-bold text-base">{{ detail.absensi?.pulang_izin ?? 0 }} Hari</span>
              </div>
              <div class="bg-base-200 p-2 rounded-lg">
                <span class="block text-xs text-gray-500">Pulang Tidak Izin</span>
                <span class="font-bold text-base"
                  >{{ detail.absensi?.pulang_tidak_izin ?? 0 }} Hari</span
                >
              </div>
            </div>
          </div>

          <!-- 6. CATATAN -->
          <div class="bg-base-100 p-4 rounded-xl shadow-sm">
            <h4 class="font-bold text-sm border-b pb-1.5 mb-2">CATATAN</h4>
            <p class="text-xs text-gray-700 leading-relaxed">
              "{{ detail.catatan || 'Tidak ada catatan.' }}"
            </p>
          </div>
        </div>

        <!-- Jika data tidak ditemukan / loading -->
        <div v-else class="bg-base-100 p-8 rounded-xl text-center shadow-sm">
          <p class="text-sm text-gray-500">Data laporan tidak ditemukan atau sedang dimuat...</p>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<style></style>
