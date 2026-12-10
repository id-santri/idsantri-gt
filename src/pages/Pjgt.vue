<script setup>
import { ref, onMounted } from 'vue'
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import TombolKembali from '@/components/TombolKembali.vue'
// Pastikan Profile sudah di-import sesuai path file Anda
import Profile from '@/model/Profile'

const loading = ref(false)
const idPjgt = ref('')
const nama = ref('')
const alamatPjgt = ref('')
const namaLembaga = ref('')
const telepon = ref('')
const jenisLembaga = ref('')

const getDataPjgt = async () => {
  try {
    loading.value = true
    const response = await Profile.get()
    // const dataGtApi = response.data?.pjgt || response.data?.data?.pjgt || {}
    const dataPjgtApi = response.data?.pjgt || response.pjgt || {}

    // Simpan ke localStorage
    localStorage.setItem('profile-pjgt', JSON.stringify(dataPjgtApi))

    // Isi nilai ref dengan data dari API (sesuaikan nama field-nya)
    idPjgt.value = dataPjgtApi.id || ''
    nama.value = dataPjgtApi.nama || ''
    alamatPjgt.value = dataPjgtApi.alamat_pendek || ''
    namaLembaga.value = dataPjgtApi.nama_lembaga || ''
    telepon.value = dataPjgtApi.telepon || ''
    jenisLembaga.value = dataPjgtApi.jenis_lembaga || ''
  } catch (error) {
    console.error('Error fetching PJGT data:', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await getDataPjgt()
})
</script>

<template>
  <section>
    <loadingIndicator v-if="loading" />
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
          <div class="flex justify-between items-center w-full">
            <TombolKembali />
            <!-- <h2 class="text-lg font-bold text-base-content"">Rekap Laporan</h2> -->
          </div>
          <!-- ID Card Relatif -->

          <div class="text-sm font-bold tracking-wider text-primary uppercase"></div>

          <div
            class="w-full text-center bg-base-100 py-2 rounded-lg border border-dashed border-gray-300"
          >
            <span class="text-sm font-bold text-base-content tracking-widest uppercase"
              >Penanggung Jawab GT</span
            >
          </div>

          <!-- Konten Tengah: Foto & Nama -->
          <div class="flex flex-col items-center w-full">
            <div
              class="w-1/2 aspect-square rounded-full bg-gray-300 border-4 border-primary-content mb-4 overflow-hidden"
            >
              <!-- Foto di sini -->
              <img
                src="../assets/default.png"
                alt="Foto Profil"
                class="w-full h-full object-cover"
              />
            </div>
            <!-- Detail Teks Modern -->
            <div
              class="w-full mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100"
            >
              <!-- ID -->
              <div class="px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs font-medium text-gray-500">ID PJGT</span>
                <span
                  class="px-2.5 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full"
                >
                  #{{ idPjgt }}
                </span>
              </div>

              <!-- Nama -->
              <div class="px-4 py-3.5 flex flex-col gap-1">
                <span class="text-xs font-medium text-gray-400">Nama Lengkap</span>
                <p class="text-sm font-semibold text-gray-800">{{ nama }}</p>
              </div>

              <!-- Alamat PJGT -->
              <div class="px-4 py-3.5 flex flex-col gap-1">
                <span class="text-xs font-medium text-gray-400">Alamat PJGT</span>
                <p class="text-sm font-medium text-gray-700 leading-relaxed">{{ alamatPjgt }}</p>
              </div>

              <!-- Nama Lembaga -->
              <div class="px-4 py-3.5 flex flex-col gap-1">
                <span class="text-xs font-medium text-gray-400">Nama Lembaga</span>
                <p class="text-sm font-semibold text-gray-800">{{ namaLembaga }}</p>
              </div>

              <!-- Jenis Lembaga -->
              <div class="px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs font-medium text-gray-400">Jenis Lembaga</span>
                <span class="text-sm font-medium text-gray-700">{{ jenisLembaga }}</span>
              </div>

              <!-- Telepon -->
              <div class="px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs font-medium text-gray-400">Nomor Telepon</span>
                <a
                  :href="`tel:${telepon}`"
                  class="text-sm font-semibold text-emerald-600 hover:underline"
                >
                  {{ telepon }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
