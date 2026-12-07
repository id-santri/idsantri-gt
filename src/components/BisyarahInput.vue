<script setup>
import { ref, watch } from 'vue'

// Menerima judul dari parent ("Diniyah" atau "Formal")
const props = defineProps({
  judul: {
    type: String,
    default: 'Bisyaroh',
  },
})

// Menghubungkan v-model dari Form.vue (objek { nominal, tepat_waktu, tgl_terima, keterangan })
const bisyarah = defineModel({
  type: Object,
  required: true,
})

// State lokal untuk dropdown Ya/Tidak
const terimaBisyarah = ref('Ya')

// Opsional: Reset data jika user mengubah pilihan menjadi "Tidak"
watch(terimaBisyarah, (nilaiBaru) => {
  if (nilaiBaru === 'Tidak') {
    bisyarah.value.nominal = 0
    bisyarah.value.tepat_waktu = false
    bisyarah.value.tgl_terima = ''
  }
})
</script>

<template>
  <div class="card p-2.5 bg-base-200 space-y-2.5">
    <!-- Judul dinamis sesuai props -->
    <h2 class="section-title text-primary">{{ props.judul }}</h2>

    <!-- 1. Dropdown Terima Bisyaroh (Ya / Tidak) -->
    <label class="block">
      <span class="field-label">Terima Bisyaroh</span>
      <select v-model="terimaBisyarah" class="select select-sm field-select bg-base-100 w-24">
        <option value="Ya">Ya</option>
        <option value="Tidak">Tidak</option>
      </select>
    </label>

    <!-- 2. Munculkan 4 properti objek bisyarah jika memilih "Ya" -->
    <div v-if="terimaBisyarah === 'Ya'" class="space-y-2.5 pt-2 border-t border-base-300">
      <!-- Nominal -->
      <label class="block">
        <span class="field-label">Nominal</span>
        <input
          v-model.number="bisyarah.nominal"
          type="number"
          min="0"
          placeholder="Contoh: 500000"
          class="input input-sm field bg-base-100 w-full"
        />
      </label>

      <!-- Tepat Waktu -->
      <label class="block">
        <span class="field-label">Tepat Waktu</span>
        <select
          v-model="bisyarah.tepat_waktu"
          class="select select-sm field-select bg-base-100 w-24"
        >
          <option :value="true">Ya</option>
          <option :value="false">Tidak</option>
        </select>
      </label>

      <!-- Tanggal Terima -->
      <label class="block">
        <span class="field-label">Tanggal Terima</span>
        <input
          v-model="bisyarah.tgl_terima"
          type="date"
          class="input input-sm field bg-base-100 w-full"
        />
      </label>
    </div>
  </div>
</template>
