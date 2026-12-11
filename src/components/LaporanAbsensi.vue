<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
})

const absensi = defineModel({
  type: Number,
  default: 0,
})
</script>

<template>
  <label class="block">
    <span class="field-label">{{ label }}</span>
    <input
      v-model.number="absensi"
      type="number"
      min="0"
      class="input input-sm field bg-base-100 w-full"
    />
  </label>
</template>

<style></style>
