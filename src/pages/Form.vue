<script setup>
// // BARU
import { ref, reactive, computed, onMounted } from 'vue'
import { dataGuruTugas } from '@/stores/data'
import { useLaporanStore } from '@/stores/laporan'
import { toast } from 'vue3-toastify'
import FormTingkatKelas from '@/components/FormTingkatKelas.vue'
import Bisyarah from '@/components/BisyarahInput.vue'
import RatingBintang from '@/components/RatingBintang.vue'
import { useRouter, useRoute } from 'vue-router'
import LoadingIndicator from '@/components/LoadingIndicator.vue'

const laporanStore = useLaporanStore()
const guruStore = dataGuruTugas()
const router = useRouter()
const route = useRoute()
const loading = ref(false) // Tambahkan state loading untuk menampilkan indikator saat memuat data

// Kunci dropdown jika ada parameter ID di URL (baik mode Tambah dari Rekap maupun Edit)
const isConfigLocked = computed(() => Boolean(route.params.id))

// 1. Ambil data laporan lama saat halaman dibuka jika ada parameter :id
onMounted(async () => {
  // 1. Pastikan detailData guru (untuk th_ajaran_h) sudah terisi
  if (!guruStore.detailData?.th_ajaran_h) {
    await guruStore.getProfileGuru()
  }

  const paramId = route.params.id
  const isTambah = route.query.mode === 'tambah'

  if (isTambah && paramId && paramId !== 'undefined') {
    // MODE TAMBAH: Isi config_id dari parameter URL, biarkan input lain kosong
    laporan.config_id = paramId
  } else if (paramId && paramId !== 'undefined') {
    // MODE EDIT: Ambil data laporan lama berdasarkan item.id
    try {
      loading.value = true // Tampilkan indikator loading saat memuat data
      const dataLama = await laporanStore.getLaporanById(paramId)
      if (dataLama) {
        Object.assign(laporan, dataLama)
      }
    } catch (error) {
      toast('Gagal memuat data laporan untuk diedit', { type: 'error' })
    } finally {
      loading.value = false // Sembunyikan indikator loading setelah selesai
    }
  }
})

const data = dataGuruTugas()
const waliKelas = ref(data.waliKelas)
const guruFan = ref(data.guruFan)
const bulanHijri = ref(data.bulanHijri)
const detailData = ref(data.detailData)
console.log(waliKelas.value)
console.log(guruFan.value)
console.log(bulanHijri.value)
console.log(detailData.value)

const laporan = reactive({
  config_id: bulanHijri.value || '1447-1448-11',
  diniyah_mengajar: [
    // {
    //   id: 0, // number|string
    //   status: 'Guru Fan',
    //   tingkat: 'Tsanawiyah',
    //   kelas: '1',
    //   sex_murid: 'Balighah Campuran ',
    // },
  ],
  diniyah_bisyarah: {
    nominal: 0,
    tepat_waktu: true,
    tgl_terima: '',
  },

  formal_mengajar: [
    // {
    //   id: 0, // number|string
    //   status: 'Guru Fan',
    //   tingkat: 'Tsanawiyah',
    //   kelas: '1',
    //   sex_murid: 'Balighah Campuran ',
    // },
  ],
  formal_bisyarah: {
    nominal: 0,
    tepat_waktu: true,
    tgl_terima: '',
  },

  kegiatan_tambahan: {
    quran: '',
    kitab: '',
    imam_maktubah: '',
    imam_jumat: '',
  },
  fasilitas: {
    mck: 0,
    makan: 0,
    kamar: 0,
  },
  hubungan: {
    pjgt: 5, // 1-5 => rating
    guru: 3, // 1-5 => rating
    tuan_rumah: 4, // 1-5 => rating
  },
  absensi: {
    sakit: 1,
    pergi_izin: 3,
    pergi_tidak_izin: 3,
    pulang_izin: 2,
    pulang_tidak_izin: 2,
  },

  catatan: 'Kondisi kegiatan belajar mengajar berjalan kondusif.',
})

// 2. Sesuaikan fungsi handleSubmitLaporan
const handleSubmitLaporan = async () => {
  const paramId = route.params.id
  const isTambah = route.query.mode === 'tambah'

  try {
    loading.value = true // Tampilkan indikator loading
    if (isTambah || !paramId) {
      // Kirim sebagai laporan baru
      await laporanStore.tambahLaporanBaru(laporan)
      toast('Laporan berhasil dikirim!', { type: 'success' })
    } else {
      // Update laporan yang sudah ada
      await laporanStore.updateLaporan(paramId, laporan)
      toast('Laporan berhasil diperbarui!', { type: 'success' })
    }

    router.push('/rekap') // Sesuaikan dengan path halaman Rekap Anda
  } catch (error) {
    toast(error.message || 'Gagal menyimpan laporan.', { type: 'error' })
  } finally {
    loading.value = false // Sembunyikan indikator loading setelah selesai
  }
}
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
        class="relative z-10 mt-20 rounded-t-2xl bg-primary-content pb-24 shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
      >
        <div class="px-2.5 pb-5">
          <!-- Form Baru -->

          <form class="mt-3 space-y-2.5" @submit.prevent="handleSubmitLaporan">
            <div class="card p-2.5 bg-base-200">
              <!-- Header & Tombol Kembali -->
              <div class="flex justify-between items-center gap-3 mb-2 w-full">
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
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h2 class="section-title mb-3 text-base-content">Form Laporan Guru Tugas</h2>
                  <p class="max-w-46.25 text-[10px] leading-[1.4] text-base-content">
                    Silakan isi form laporan guru tugas dengan lengkap dan benar.
                  </p>
                </div>
              </div>
              <div>
                <label
                  ><span class="field-label my-2">Laporan Bulan</span>
                  <select
                    v-model="laporan.config_id"
                    :disabled="isConfigLocked"
                    class="select select-sm field-select bg-base-100 w-full"
                  >
                    <option disabled value="">Pilih Bulan...</option>
                    <option
                      v-for="item in bulanHijri"
                      :key="item.no"
                      :value="`${detailData.th_ajaran_h}-${String(item.no).padStart(2, '0')}`"
                    >
                      {{ item.bulan }}
                    </option>
                  </select>
                </label>
                <label
                  ><span class="field-label my-4">Nama GT</span
                  ><input disabled v-model="detailData.nama" type="text" class="field bg-base-100"
                /></label>
                <label
                  ><span class="field-label my-4">Nama PJGT</span
                  ><input v-model="detailData.pjgt_nama" type="text" class="field bg-base-100"
                /></label>
                <label
                  ><span class="field-label my-4">Nama Madrasah/Ponpes</span
                  ><input
                    v-model="detailData.pjgt_nama_lembaga"
                    type="text"
                    class="field bg-base-100"
                /></label>
                <label
                  ><span class="field-label my-4">Alamat</span
                  ><input v-model="detailData.alamat_pendek" type="text" class="field bg-base-100"
                /></label>
              </div>
            </div>

            <!-- contoh -->

            <!-- end contoh -->

            <!-- BAGIAN 1 & 2: DINIYAH & FORMAL (Berdampingan di layar besar) -->
            <div class="grid grid-cols-1 gap-4">
              <!-- KARTU DINIYAH -->
              <div class="card p-3.5 bg-base-200 shadow-sm space-y-4">
                <h2 class="section-title text-primary border-b border-base-300 pb-2">
                  1. Tugas Mengajar & Bisyaroh Diniyah
                </h2>

                <!-- Komponen Tingkat & Kelas Diniyah -->
                <div>
                  <p class="field-label font-semibold mb-1.5">Daftar Kelas Mengajar (Diniyah)</p>
                  <FormTingkatKelas jenis="diniyah" v-model="laporan.diniyah_mengajar" />
                </div>

                <!-- Komponen Bisyaroh Diniyah -->
                <Bisyarah judul="Bisyaroh Diniyah" v-model="laporan.diniyah_bisyarah" />
              </div>

              <!-- KARTU FORMAL -->
              <div class="card p-3.5 bg-base-200 shadow-sm space-y-4">
                <h2 class="section-title text-primary border-b border-base-300 pb-2">
                  2. Tugas Mengajar & Bisyaroh Formal
                </h2>

                <!-- Komponen Tingkat & Kelas Formal -->
                <div>
                  <p class="field-label font-semibold mb-1.5">Daftar Kelas Mengajar (Formal)</p>
                  <FormTingkatKelas jenis="formal" v-model="laporan.formal_mengajar" />
                </div>

                <!-- Komponen Bisyaroh Formal -->
                <Bisyarah judul="Bisyaroh Formal" v-model="laporan.formal_bisyarah" />
              </div>
            </div>

            <!-- BAGIAN 3 & 4: ABSENSI & KEGIATAN EXTRA (Berdampingan di layar besar) -->
            <div class="grid grid-cols-1 gap-4">
              <!-- KARTU ABSENSI -->
              <div class="card p-3.5 bg-base-200 shadow-sm space-y-3">
                <h2 class="section-title text-primary border-b border-base-300 pb-2">
                  3. Absensi / Ketidakhadiran (Hari)
                </h2>

                <div class="grid grid-cols-2 gap-3">
                  <label class="block">
                    <span class="field-label">Sakit</span>
                    <input
                      v-model.number="laporan.absensi.sakit"
                      type="number"
                      min="0"
                      class="input input-sm field bg-base-100 w-full"
                    />
                  </label>

                  <label class="block">
                    <span class="field-label">Pergi Izin</span>
                    <input
                      v-model.number="laporan.absensi.pergi_izin"
                      type="number"
                      min="0"
                      class="input input-sm field bg-base-100 w-full"
                    />
                  </label>

                  <label class="block">
                    <span class="field-label">Pergi Tanpa Izin</span>
                    <input
                      v-model.number="laporan.absensi.pergi_tidak_izin"
                      type="number"
                      min="0"
                      class="input input-sm field bg-base-100 w-full"
                    />
                  </label>

                  <label class="block">
                    <span class="field-label">Pulang Izin</span>
                    <input
                      v-model.number="laporan.absensi.pulang_izin"
                      type="number"
                      min="0"
                      class="input input-sm field bg-base-100 w-full"
                    />
                  </label>

                  <label class="block">
                    <span class="field-label">Pulang Tanpa Izin</span>
                    <input
                      v-model.number="laporan.absensi.pulang_tidak_izin"
                      type="number"
                      min="0"
                      class="input input-sm field bg-base-100 w-full"
                    />
                  </label>
                </div>
              </div>

              <!-- BAGIAN FASILITAS -->
              <div class="card p-3.5 bg-base-200 shadow-sm space-y-3">
                <h2 class="section-title text-primary border-b border-base-300 pb-2">
                  4. Fasilitas Pondok / Tempat Tugas
                </h2>

                <div class="space-y-2.5">
                  <RatingBintang label="Fasilitas MCK" v-model="laporan.fasilitas.mck" />
                  <RatingBintang label="Fasilitas Makan" v-model="laporan.fasilitas.makan" />
                  <RatingBintang label="Fasilitas Kamar" v-model="laporan.fasilitas.kamar" />
                </div>
              </div>

              <!-- KARTU KEGIATAN TAMBAHAN -->
              <div class="card p-3.5 bg-base-200 shadow-sm space-y-3">
                <h2 class="section-title text-primary border-b border-base-300 pb-2">
                  5. Kegiatan Tambahan
                </h2>

                <div class="grid grid-cols-1 gap-2.5">
                  <label class="block">
                    <span class="field-label">Mengajar Al-Qur'an</span>
                    <select
                      v-model="laporan.kegiatan_tambahan.quran"
                      class="select select-sm field-select bg-base-100 w-full"
                    >
                      <option value="" disabled>-- Pilih --</option>
                      <option value="Aktif">Ya</option>
                      <option value="Tidak Aktif">Tidak</option>
                    </select>
                  </label>

                  <label class="block">
                    <span class="field-label">Mengajar Kitab</span>
                    <select
                      v-model="laporan.kegiatan_tambahan.kitab"
                      class="select select-sm field-select bg-base-100 w-full"
                    >
                      <option value="" disabled>-- Pilih --</option>
                      <option value="Aktif">Ya</option>
                      <option value="Tidak Aktif">Tidak</option>
                    </select>
                  </label>

                  <label class="block">
                    <span class="field-label">Imam Maktubah</span>
                    <select
                      v-model="laporan.kegiatan_tambahan.imam_maktubah"
                      class="select select-sm field-select bg-base-100 w-full"
                    >
                      <option value="" disabled>-- Pilih --</option>
                      <option value="Sering">Ya</option>
                      <option value="Tidak Pernah">Tidak</option>
                    </select>
                  </label>

                  <label class="block">
                    <span class="field-label">Imam Jumat</span>
                    <select
                      v-model="laporan.kegiatan_tambahan.imam_jumat"
                      class="select select-sm field-select bg-base-100 w-full"
                    >
                      <option value="" disabled>-- Pilih --</option>
                      <option value="Sering">Ya</option>
                      <option value="Tidak Pernah">Tidak</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <!-- BAGIAN HUBUNGAN SOSIAL & KETERANGAN -->
            <div class="card p-3.5 bg-base-200 shadow-sm space-y-3">
              <h2 class="section-title text-primary border-b border-base-300 pb-2">
                6. Hubungan Sosial & Catatan
              </h2>

              <div class="space-y-2.5">
                <RatingBintang label="Hubungan dengan PJGT" v-model="laporan.hubungan.pjgt" />
                <RatingBintang
                  label="Hubungan dengan Sesama Guru"
                  v-model="laporan.hubungan.guru"
                />
                <RatingBintang
                  label="Hubungan dengan Tuan Rumah"
                  v-model="laporan.hubungan.tuan_rumah"
                />
              </div>

              <label class="block pt-2">
                <span class="field-label">Catatan Laporan / Usulan kepada UGT</span>
                <textarea
                  v-model="laporan.catatan"
                  rows="3"
                  placeholder="Tuliskan catatan atau kendala selama bertugas..."
                  class="textarea textarea-sm field bg-base-100 w-full"
                ></textarea>
              </label>
            </div>
            <button
              type="submit"
              class="mt-4 w-full rounded-lg bg-primary py-3 text-[11px] font-bold text-accent-content"
            >
              Simpan Laporan
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
