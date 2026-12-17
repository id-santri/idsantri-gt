<script setup>
import { ref, computed } from 'vue'

// Hubungkan langsung array dari komponen induk menggunakan defineModel
const daftarPilihan = defineModel({ type: Array, default: () => [] })

const selectedKegiatan = ref('')
const selectedDurasi = ref('')

const opsiDurasi = [
  { nama: 'Harian' },
  { nama: 'Mingguan' },
  { nama: 'Bulanan' },
  { nama: 'Insidentil' },
]
const opsiKegiatan = [
  'Pengajian Quran',
  'Pengajian Kitab',
  'Imam Sholat Maktubah',
  'Imam Sholat Jumat',
  'Khotib Jumat',
  'Kursus Baca Kitab',
  'Kursus Kaligrafi',
  'Kursus Hadroh',
  'Pencak Silat',
]

const tambahKegiatan = () => {
  if (!selectedKegiatan.value || !selectedDurasi.value) return
  // console.log(daftarPilihan.value)
  const data = {
    id: Date.now(),
    nama: selectedKegiatan.value,
    siklus: selectedDurasi.value,
  }
  // console.log('data', data)
  // return
  daftarPilihan.value.push(data)
  // console.log('daftar', daftarPilihan.value)
  // return

  // Reset form setelah ditambah
  selectedKegiatan.value = ''
  selectedDurasi.value = ''
}

const hapusPilihan = (id) => {
  daftarPilihan.value = daftarPilihan.value.filter((item) => item.id !== id)
}
</script>

<template>
  <div class="bg-base-200 rounded-xl max-w-2xl">
    <!-- Container Dropdown Berjejer ke Samping -->
    <div class="grid grid-cols-2 gap-2.5 mb-3">
      <!-- Dropdown Pilih Status -->

      <div class="form-control w-full">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content">Nama Kegiatan</span>
        </label>
        <!-- <input
          type="text"
          v-model="selectedKegiatan"
          placeholder="Masukkan nama kegiatan"
          class="input input-bordered field w-full bg-base-100 focus:outline-none"
        /> -->
        <select v-model="selectedKegiatan" class="select select-bordered field w-full bg-base-100">
          <option value="" disabled>-- Pilih Kegiatan --</option>
          <option v-for="t in opsiKegiatan" :key="t" :value="t">
            {{ t }}
          </option>
        </select>
      </div>

      <!-- Dropdown Pilih Durasi -->
      <div class="form-control w-full">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content">Pilih Siklus</span>
        </label>
        <select v-model="selectedDurasi" class="select select-bordered field w-full bg-base-100">
          <option value="" disabled>-- Pilih Siklus --</option>
          <option v-for="t in opsiDurasi" :key="t.nama" :value="t.nama">
            {{ t.nama }}
          </option>
        </select>
      </div>
    </div>
    <!-- Tombol Header -->
    <div class="w-full flex items-center justify-center">
      <button
        type="button"
        @click="tambahKegiatan"
        :disabled="!selectedKegiatan || !selectedDurasi"
        class="btn btn-sm field w-full bg-primary hover:bg-[#1a2b22] text-white border-none normal-case font-normal disabled:opacity-50"
      >
        Tambah Kegiatan
      </button>
    </div>

    <!-- Hasil Pilihan Tampil di Bawahnya & Bisa Dihapus -->
    <div v-if="daftarPilihan?.length > 0" class="mt-5 pt-4 border-t border-base-300">
      <p class="field-label text-sm text-base-content/70 mb-2">Kegiatan & Durasi Terpilih:</p>
      <div class="flex flex-wrap gap-2">
        <div
          v-for="item in daftarPilihan"
          :key="item.id"
          class="badge field badge-lg bg-base-100 border-base-300 gap-2 py-4 px-3 shadow-sm"
        >
          <span class="font-medium"> {{ item.nama }} - {{ item.siklus }} </span>
          <button
            type="button"
            @click="hapusPilihan(item.id)"
            class="btn btn-ghost btn-xs btn-circle text-error hover:bg-error/10"
            title="Hapus"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
