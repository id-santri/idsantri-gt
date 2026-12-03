<script setup>
import { ref, computed } from 'vue'
import { dataGuruTugas } from '../stores/data'
import QrcodeVue from 'qrcode.vue'

const data = dataGuruTugas()
const idGuru = ref(data.detailData.id || '')
const namaGuru = ref(data.detailData.nama || '')
const umurGuru = ref(data.detailData.umur || '')
const tahunAjaranGuru = ref(data.detailData.th_ajaran_h || '')
const tempatTugasGuru = ref(data.detailData.pjgt_nama_lembaga || '')
const alamatGuru = ref(data.detailData.alamat_pendek || '')
const img = ref(data.detailData.image_url || '')
const qrSize = ref(200)

// Menggunakan optional chaining yang aman untuk mengambil ID guru
const dataId = computed(() => {
  return data.detailData.id.toString() || ''
})

// Gambar default jika user belum mengunggah foto
const defaultImage = 'https://unsplash.com'
const avatarUrl = ref(defaultImage)

// Handler untuk membaca file yang diunggah
const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Membuat URL sementara untuk preview gambar (lebih cepat & efisien dibanding FileReader)
    avatarUrl.value = URL.createObjectURL(file)
  }
}
</script>

<template>
  <section class="mx-auto min-h-screen bg-base-100">
    <div class="max-w-106.5 mx-auto min-h-screen bg-base-200">
      <div class="mt-0.75 space-y-2.5">
        <div
          class="card p-2.5 min-h-screen pt-10 pb-20 mt-7 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
        >
          <div
            class="w-full max-w-sm rounded-2xl bg-base-100 border border-gray-200 p-6 shadow-sm flex flex-col items-center"
          >
            <h2 class="mb-4 text-lg font-bold text-base-content text-center">QR Code Guru Tugas</h2>

            <!-- Area Tampilan QR Code -->
            <div
              v-if="dataId"
              class="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-base-300 p-6 w-full"
            >
              <div class="rounded-lg bg-base-100 p-3 shadow-xs">
                <!-- Value otomatis berisi ID dari Pinia -->
                <QrcodeVue :value="dataId" :size="qrSize" level="H" />
              </div>

              <!-- Menampilkan ID & Nama dari Pinia -->
              <p
                class="mt-4 text-sm font-semibold text-slate-700 bg-slate-200 px-3 py-1 rounded-sm"
              >
                ID: {{ dataId }}
              </p>
            </div>

            <!-- Tampilan Loading jika data belum siap -->
            <div v-else class="text-sm text-slate-500 py-6">Memuat data...</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
