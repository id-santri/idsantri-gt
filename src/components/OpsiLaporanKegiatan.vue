<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
})

const kegiatan = defineModel({
  type: String,
  default: '',
})
</script>

<template>
  <label class="block">
    <span class="field-label">{{ label }}</span>
    <select v-model="kegiatan" class="select select-sm field-select bg-base-100 w-full">
      <option value="" disabled>-- Pilih --</option>
      <option v-for="item in options" :key="item" :value="item.value">{{ item.label }}</option>
    </select>
  </label>
</template>

<style></style>
