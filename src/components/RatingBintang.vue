<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  max: {
    type: Number,
    default: 5,
  },
})

// Menghubungkan angka rating dua arah dengan v-model di Form.vue
const nilai = defineModel({
  type: Number,
  default: 0,
})
</script>

<template>
  <div
    class="flex items-center justify-between bg-base-100 px-3 py-2 rounded-lg border border-base-300"
  >
    <span class="field-label text-xs sm:text-sm font-medium pr-2">{{ props.label }}</span>

    <div class="flex items-center gap-1.5 shrink-0">
      <div class="flex items-center">
        <button
          v-for="bintang in props.max"
          :key="bintang"
          type="button"
          @click="nilai = bintang"
          class="p-0.5 transition-transform hover:scale-110 focus:outline-none"
        >
          <svg
            xmlns="http://w3.org"
            viewBox="0 0 24 24"
            class="w-5 h-5"
            :class="
              bintang <= nilai ? 'fill-amber-400 text-amber-400' : 'fill-gray-300 text-gray-300'
            "
          >
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
        </button>
      </div>
      <span class="text-xs font-semibold text-base-content/70 whitespace-nowrap">
        ({{ nilai }}/{{ props.max }})
      </span>
    </div>
  </div>
</template>
