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
  <section>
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
      <div class="mt-0.75 space-y-2.5">
        <div
          class="relative z-10 mt-20 pt-3 px-2.5 pb-17 rounded-t-2xl bg-primary-content shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
        >
          <div
            class="card min-h-screen pt-3 px-2.5 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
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
