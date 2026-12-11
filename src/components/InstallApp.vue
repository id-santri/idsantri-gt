<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCaretDown,
  faCaretUp,
  faCircleInfo,
  faMobileScreenButton,
} from '@fortawesome/free-solid-svg-icons'

const deferredPrompt = ref(null)
const showInstallBanner = ref(false)
const showIosComp = ref(false)

const getOS = () => {
  const userAgent = window.navigator.userAgent
  const osList = [
    { regex: /windows/i, name: 'Windows' },
    { regex: /android/i, name: 'Android' },
    { regex: /(iphone|ipad|ipod)/i, name: 'iOS' },
    { regex: /linux/i, name: 'Linux' },
    { regex: /mac/i, name: 'Mac/iOS' },
  ]

  return osList.find(({ regex }) => regex.test(userAgent))?.name || 'Unknown OS'
}

const isIos = () => getOS() === 'iOS'
const isAndroid = () => getOS() === 'Android'

const handleBeforeInstallPrompt = (e) => {
  // Mencegah browser menampilkan prompt default
  e.preventDefault()
  // Simpan event ke state
  deferredPrompt.value = e

  // Tampilkan UI khusus untuk instalasi
  if (isIos() || isAndroid()) {
    showInstallBanner.value = true
  }
}

onMounted(() => {
  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
})

const installPwa = async () => {
  if (!deferredPrompt.value) return

  // Tampilkan prompt instalasi
  deferredPrompt.value.prompt()

  // Tangani hasil pengguna
  const choiceResult = await deferredPrompt.value.userChoice
  if (choiceResult.outcome === 'accepted') {
    console.log('User accepted the install prompt')
  } else {
    console.log('User dismissed the install prompt')
  }

  // Reset event
  deferredPrompt.value = null
  showInstallBanner.value = false
}
</script>

<template>
  <div
    v-if="showInstallBanner"
    role="alert"
    class="p-2 mb-2 rounded-md card bg-success text-success-content"
  >
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <div>
          <FontAwesomeIcon :icon="faCircleInfo" class="w-7 h-7" />
        </div>
        <div class="text-sm italic text-left">
          Instal aplikasi untuk mendapatkan pengalaman lebih baik!
        </div>
      </div>

      <button v-if="isAndroid()" type="button" class="px-2 btn btn-neutral" @click="installPwa">
        <FontAwesomeIcon :icon="faMobileScreenButton" class="w-5 h-5" />
        Instal
      </button>

      <button
        v-if="isIos()"
        type="button"
        class="font-medium border-none rounded-full shadow-sm btn btn-ghost btn-circle btn-sm text-neutral shadow-neutral"
        @click="showIosComp = !showIosComp"
      >
        <FontAwesomeIcon :icon="showIosComp ? faCaretUp : faCaretDown" class="w-6 h-6" />
      </button>
    </div>

    <template v-if="showIosComp">
      <div class="mt-2 mb-0 divider"></div>
      <div class="w-full text-left rounded-md card">
        <p>Bagi Pengguna iOS!</p>
        <ul class="ml-4 text-sm font-light list-decimal list-outside">
          <li>
            Pastikan Anda menggunakan browser
            <span class="font-semibold">Safari</span>;
          </li>
          <li>Ketuk ikon bagikan (sebuah kotak dengan panah ke atas di bagian bawah layar);</li>
          <li>
            Gulir ke bawah dalam menu bagikan dan pilih opsi &ldquo;Tambahkan ke Layar Utama&rdquo;;
          </li>
          <li>Anda mungkin akan diminta untuk memberikan nama dan mengonfigurasi ikon;</li>
          <li>
            Ketuk &ldquo;Tambahkan&rdquo; di pojok kanan atas layar untuk menyelesaikan proses;
          </li>
        </ul>
      </div>
    </template>
  </div>
</template>
