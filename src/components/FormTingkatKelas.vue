<script setup>
import { ref, computed, watch } from 'vue'

// 1. Terima prop 'jenis' dari Form.vue
const props = defineProps({
  jenis: {
    type: String,
    default: 'diniyah', // 'diniyah' atau 'formal'
  },
})

// Hubungkan langsung array dari komponen induk menggunakan defineModel
const daftarPilihan = defineModel({ type: Array, default: () => [] })

const selectedStatus = ref('')
const selectedTingkat = ref('')
const selectedKelas = ref('')
const selectedSexMurid = ref('')

// 2. Data tingkat dinamis berdasarkan prop 'jenis'
const opsiTingkat = computed(() => {
  if (props.jenis === 'formal') {
    return [
      { nama: 'SD sederajat', kelas: ['1', '2', '3', '4', '5', '6'] },
      { nama: 'SMP sederajat', kelas: ['7', '8', '9'] },
      { nama: 'SMA sederajat', kelas: ['10', '11', '12'] },
    ]
  }
  // Default untuk Diniyah (sesuaikan dengan jenjang diniyah di tempat Anda)
  return [
    { nama: 'Sifir', kelas: ['A', 'B'] },
    { nama: 'Ibtidaiyah', kelas: ['1', '2', '3', '4', '5', '6'] },
    { nama: 'Tsanawiyah', kelas: ['1', '2', '3'] },
    { nama: 'Aliyah', kelas: ['1', '2', '3'] },
  ]
})

// 3. Opsi kelas otomatis mengikuti tingkat yang dipilih
const opsiKelas = computed(() => {
  const ditemukan = opsiTingkat.value.find((item) => item.nama === selectedTingkat.value)
  return ditemukan ? ditemukan.kelas : []
})

// Reset kelas jika tingkat diganti
watch(selectedTingkat, () => {
  selectedKelas.value = ''
})

// // Data master Tingkat dan kelas (Array of Objects seperti di gambar)
// const dataTingkat = [
//   {
//     Idadiyah: ['1', '2', '3', '4', ' 5', ' 6'],
//   },
//   {
//     Ibtidaiyah: [' 1', ' 2', ' 3', ' 4', ' 5', ' 6'],
//   },
//   {
//     Tsanawiyah: [' 1', ' 2', ' 3'],
//   },
//   {
//     Aliyah: [' 1', ' 2', ' 3'],
//   },
// ]

// const daftarPilihan = ref([])

// // 1. Ambil daftar nama Tingkat dari setiap object di dalam array
// const listNamaTingkat = computed(() => {
//   return dataTingkat.map((item) => Object.keys(item)[0])
// })

// // 2. Cari object yang memiliki key sesuai Tingkat yang dipilih, lalu ambil array kelasnya
// const opsiKelas = computed(() => {
//   if (!selectedTingkat.value) return []

//   const found = dataTingkat.find((item) => Object.keys(item)[0] === selectedTingkat.value)
//   return found ? found[selectedTingkat.value] : []
// })

const handleTingkatChange = () => {
  selectedKelas.value = ''
  selectedSexMurid.value = ''
}

const tambahTingkat = () => {
  if (
    !selectedStatus.value ||
    !selectedTingkat.value ||
    !selectedKelas.value ||
    !selectedSexMurid.value
  )
    return

  daftarPilihan.value.push({
    id: Date.now(),
    status: selectedStatus.value,
    tingkat: selectedTingkat.value,
    kelas: selectedKelas.value,
    sex_murid: selectedSexMurid.value,
  })

  // Reset form setelah ditambah
  selectedStatus.value = ''
  selectedTingkat.value = ''
  selectedKelas.value = ''
  selectedSexMurid.value = ''
}

const hapusPilihan = (id) => {
  daftarPilihan.value = daftarPilihan.value.filter((item) => item.id !== id)
}

// const tambahTingkat = () => {
//   if (
//     !selectedStatus.value ||
//     !selectedTingkat.value ||
//     !selectedKelas.value ||
//     !selectedSexMurid.value
//   )
//     return

//   const sudahAda = daftarPilihan.value.some(
//     (item) =>
//       item.status === selectedStatus.value &&
//       item.tingkat === selectedTingkat.value &&
//       item.kelas === selectedKelas.value &&
//       item.sex_murid === selectedSexMurid.value,
//   )

//   if (!sudahAda) {
//     // 2. Push ke daftarPilihan (otomatis memperbarui laporan.wali_kelas / guru_fan)
//     daftarPilihan.value.push({
//       id: Date.now(),
//       status: selectedStatus.value,
//       tingkat: selectedTingkat.value,
//       kelas: selectedKelas.value,
//       sex_murid: selectedSexMurid.value,
//     })
//   }

//   selectedStatus.value = ''
//   selectedTingkat.value = ''
//   selectedKelas.value = ''
//   selectedSexMurid.value = ''
//   console.log('Daftar Pilihan:', daftarPilihan.value) // Debugging: lihat daftar pilihan di console
// }

// const hapusPilihan = (id) => {
//   daftarPilihan.value = daftarPilihan.value.filter((item) => item.id !== id)
// }
</script>

<template>
  <div class="bg-base-200 rounded-xl max-w-2xl">
    <!-- Container Dropdown Berjejer ke Samping -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Dropdown Pilih Status -->

      <div class="grid grid-cols-2 gap-2 mb-3">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content">Pilih Status</span>
        </label>
        <select
          v-model="selectedStatus"
          class="select select-bordered field w-full bg-base-100 focus:outline-none"
        >
          <option value="" disabled selected>-- Pilih Status --</option>
          <option value="Guru Fan">Guru Mapel</option>
          <option value="Wali Kelas">Wali Kelas</option>
        </select>
      </div>

      <!-- Dropdown Pilih Tingkat -->
      <div class="grid grid-cols-2 gap-2 mb-3">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content">Pilih Tingkat</span>
        </label>
        <select v-model="selectedTingkat" class="select select-bordered field w-full bg-base-100">
          <option value="" disabled>-- Pilih Tingkat --</option>
          <option v-for="t in opsiTingkat" :key="t.nama" :value="t.nama">
            {{ t.nama }}
          </option>
        </select>
      </div>

      <!-- Dropdown Pilih Kelas -->
      <div class="grid grid-cols-2 gap-2 mb-3">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content">Pilih Kelas</span>
        </label>
        <select
          v-model="selectedKelas"
          :disabled="!selectedTingkat"
          class="select select-bordered field w-full bg-base-100 focus:outline-none disabled:bg-base-100/60"
        >
          <option value="" disabled>-- Pilih Kelas --</option>
          <option v-for="k in opsiKelas" :key="k" :value="k">
            {{ k }}
          </option>
        </select>
      </div>
      <!-- Dropdown Pilih Sex Murid -->
      <div class="grid grid-cols-2 gap-2 mb-3">
        <label class="label pt-0">
          <span class="field-label label-text text-base text-base-content"
            >Pilih Jenis Kelamin Murid</span
          >
        </label>
        <select
          v-model="selectedSexMurid"
          :disabled="!selectedKelas"
          class="select select-bordered field w-full bg-base-100 focus:outline-none"
        >
          <option value="" disabled selected>-- Pilih Jenis Kelamin --</option>
          <option value="Laki-Laki">Laki-Laki</option>
          <option value="Perempuan">Perempuan</option>
          <option value="Campuran">Campuran</option>
        </select>
      </div>
      <!-- Tombol Header -->
      <div class="mb-4">
        <button
          type="button"
          @click="tambahTingkat"
          :disabled="!selectedStatus || !selectedTingkat || !selectedKelas || !selectedSexMurid"
          class="btn btn-sm field w-full bg-primary hover:bg-[#1a2b22] text-white border-none normal-case font-normal disabled:opacity-50"
        >
          Tambah Tingkat Kelas
        </button>
      </div>
    </div>

    <!-- Hasil Pilihan Tampil di Bawahnya & Bisa Dihapus -->
    <div v-if="daftarPilihan.length > 0" class="mt-5 pt-4 border-t border-base-300">
      <p class="field-label text-sm text-base-content/70 mb-2">Tingkat & Kelas Terpilih:</p>
      <div class="flex flex-wrap gap-2">
        <div
          v-for="item in daftarPilihan"
          :key="item.id"
          class="badge field badge-lg bg-base-100 border-base-300 gap-2 py-4 px-3 shadow-sm"
        >
          <span class="font-medium">
            {{ item.status }} - {{ item.tingkat }} - {{ item.kelas }} - {{ item.sex_murid }}</span
          >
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
