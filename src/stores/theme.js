import { defineStore } from 'pinia'

import { ref } from 'vue'

export const useThemeStore = defineStore(
  'gt-theme',
  () => {
    const currentTheme = ref(
      window.matchMedia('(prefers-color-scheme: dark)').matches ? 'mydark' : 'mylight',
    )

    // Fungsi untuk menerapkan tema ke elemen HTML root
    const initTheme = () => {
      document.documentElement.setAttribute('data-theme', currentTheme.value)
    }

    // Fungsi untuk mengganti tema (Toggle)
    const toggleTheme = () => {
      currentTheme.value = currentTheme.value === 'mylight' ? 'mydark' : 'mylight'
      initTheme()
    }

    return {
      currentTheme,
      initTheme,
      toggleTheme,
    }
  },
  {
    persist: true,
  },
)
