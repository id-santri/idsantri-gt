<template>
  <RouterLink :to="to" class="flex flex-col items-center text-center">
    <span
      class="mb-1.5 h-13 w-13 sm:h-15 sm:w-15 rounded-full bg-primary flex justify-center items-center"
    >
      <font-awesome-icon :icon="icon" class="text-lg sm:text-xl text-accent-content" />
    </span>
    <span class="whitespace-nowrap text-[11px] font-medium text-base-content">{{ label }}</span>
  </RouterLink>
</template>
<script setup>
defineProps({
  to: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})
</script>
<style lang=""></style>
