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
  <div v-if="!showInstallBanner" class="flex items-center">
    <!-- Tombol Instal untuk Android / Desktop -->
    <button
      v-if="isAndroid()"
      type="button"
      class="btn btn-sm h-8.75 min-h-8.75 bg-[#166534]/80 hover:bg-[#166534] text-white border border-white/20 rounded-2xl px-3 gap-1.5 normal-case font-medium text-xs"
      @click="installPwa"
    >
      <FontAwesomeIcon :icon="faMobileScreenButton" class="w-3.5 h-3.5 text-warning" />
      <span>Instal</span>
    </button>

    <!-- Tombol Panduan Instal untuk iOS -->
    <button
      v-if="isIos()"
      type="button"
      class="btn btn-sm h-8.75 min-h-8.75 bg-[#166534]/80 hover:bg-[#166534] text-white border border-white/20 rounded-2xl px-3 gap-1.5 normal-case font-medium text-xs"
      @click="showIosComp = !showIosComp"
    >
      <FontAwesomeIcon :icon="faMobileScreenButton" class="w-3.5 h-3.5 text-warning" />
      <span>Instal</span>
      <FontAwesomeIcon :icon="showIosComp ? faCaretUp : faCaretDown" class="w-3 h-3 opacity-80" />
    </button>
    <!-- Pop-up / Modal Panduan Khusus Pengguna iOS -->
    <Teleport to="body">
      <div
        v-if="!showIosComp"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        @click.self="showIosComp = false"
      >
        <div
          class="w-full max-w-sm rounded-2xl bg-gradient-to-br from-[#166534] to-[#14532d] text-white p-5 shadow-2xl border border-lime-400/30"
        >
          <div class="flex items-center justify-between mb-3.5 pb-2.5 border-b border-white/15">
            <h3 class="font-bold text-base flex items-center gap-2 text-lime-300">
              <FontAwesomeIcon :icon="faCircleInfo" class="w-5 h-5 text-lime-400" />
              <span>Bagi Pengguna iOS!</span>
            </h3>
            <button
              type="button"
              class="btn btn-xs btn-circle btn-ghost text-white/80 hover:bg-white/15 hover:text-white"
              @click="showIosComp = false"
            >
              ✕
            </button>
          </div>

          <ol
            class="ml-4 text-sm space-y-2.5 list-decimal list-outside text-white/95 leading-relaxed"
          >
            <li>
              Pastikan Anda menggunakan browser
              <span class="font-semibold text-lime-300">Safari</span>.
            </li>
            <li>
              Ketuk ikon <span class="font-semibold text-lime-300">Bagikan</span> (kotak dengan
              panah ke atas di bagian bawah layar).
            </li>
            <li>
              Gulir ke bawah dalam menu bagikan dan pilih opsi
              <span class="font-semibold text-lime-300">&ldquo;Tambahkan ke Layar Utama&rdquo;</span
              >.
            </li>
            <li>Anda mungkin akan diminta untuk memberikan nama dan mengonfigurasi ikon.</li>
            <li>
              Ketuk <span class="font-semibold text-lime-300">&ldquo;Tambah&rdquo;</span> di pojok
              kanan atas layar untuk menyelesaikan proses.
            </li>
          </ol>

          <div class="mt-5 flex justify-end">
            <button
              type="button"
              class="btn btn-sm bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-[#14532d] font-bold border-none rounded-full px-6 shadow-md normal-case"
              @click="showIosComp = false"
            >
              Mengerti
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<!-- <template>
  <div
    v-if="!showInstallBanner"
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
</template> -->
