<template>
  <RouterLink :to="to" class="flex flex-col items-center justify-center gap-1 no-underline pt-2">
    <font-awesome-icon :icon="icon" class="text-2xl text-primary" />
    <span class="text-primary font-bold text-[13px]">{{ label }}</span>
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
