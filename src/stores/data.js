import { defineStore } from 'pinia'

import { ref, computed } from 'vue'
import Profile from '@/model/Profile.js'
import Laporan from '@/model/Laporan.js'

/**
 * TODO: pecah menjadi beberapa store agar lebih modular:
 */

export const useRekapLaporan = defineStore('rekap-laporan', () => {
  const daftarLaporan = ref(JSON.parse(localStorage.getItem('daftarLaporan')) || [])
  const detailLaporan = ref(null)
  const getTotalLaporan = async () => {
    try {
      const response = await Laporan.getAll() // Sesuaikan nama fungsi API profile Anda
      const dataApi = response.data?.laporan || [] // Sesuaikan dengan struktur JSON backend Anda
      daftarLaporan.value = dataApi
      // Simpan ke localStorage agar data tidak hilang saat halaman di-refresh (F5)
      localStorage.setItem('daftarLaporan', JSON.stringify(dataApi))
      console.log('Daftar Laporan berhasil diperbarui:', dataApi)
    } catch (error) {
      console.error('Error fetching laporan data:', error)
    }
  }

  // Tambahkan fungsi untuk fetch detail berdasarkan ID
  const getDetailLaporan = async (id) => {
    try {
      detailLaporan.value = null // Reset data lama saat memuat ID baru
      // Sesuaikan nama method di model/Laporan.js Anda (misal: getById, show, atau find)
      const response = await Laporan.getById(id)

      // Sesuaikan dengan struktur JSON response detail dari backend Anda
      detailLaporan.value = response.data?.laporan || response.data
      console.log('Detail laporan berhasil dimuat:', detailLaporan.value)
    } catch (error) {
      console.error('Error fetching detail laporan:', error)
    }
  }

  // Hitung total panjang array agar bisa dipanggil di Dashboard
  const totalLaporan = computed(() => {
    return daftarLaporan.value.filter((item) => item.id !== null).length
  })

  return { daftarLaporan, totalLaporan, getTotalLaporan, getDetailLaporan, detailLaporan }
})

// // KODE DATA FORM LAMA

export const useLaporanStore = defineStore('laporan', () => {
  // Pastikan Anda sudah mengimpor service API laporan di bagian atas file, misalnya:
  // import Laporan from '@/services/Laporan'
  const rekapStore = useRekapLaporan()
  // Di dalam useLaporanStore (src/stores/data.js)
  const getLaporanById = async (id) => {
    try {
      // Sesuaikan dengan method get detail di model Laporan Anda (misal: Laporan.getById(id) atau Laporan.show(id))
      const response = await Laporan.getById(id)
      return response.data?.laporan || response.data
    } catch (error) {
      console.error('Gagal mengambil detail laporan:', error)
      throw error
    }
  }

  // 1. Definisikan state daftarLaporan terlebih dahulu
  const daftarLaporan = ref(JSON.parse(localStorage.getItem('daftarLaporan')) || [])

  // Ubah fungsi tambahLaporanBaru agar memanggil API backend untuk menyimpan data laporan baru, lalu memperbarui state Pinia dan localStorage.
  const tambahLaporanBaru = async (payloadLaporan) => {
    try {
      // 1. Kirim data form ke API backend (sesuaikan nama service & method POST Anda)
      const response = await Laporan.create(payloadLaporan)

      // 2. Refresh daftar laporan dari server agar formatnya 100% sinkron
      await rekapStore.getTotalLaporan()

      // 2. Ambil data laporan baru dari response API (sesuaikan struktur JSON backend Anda)
      const laporanTersimpan = response.data?.laporan || response.data || payloadLaporan

      // 3. Masukkan ke state Pinia (atau panggil ulang getTotalLaporan() agar sinkron dengan server)
      daftarLaporan.value.push(laporanTersimpan)

      // 4. Perbarui localStorage agar data tetap ada saat halaman di-refresh
      localStorage.setItem('daftarLaporan', JSON.stringify(daftarLaporan.value))

      return response
    } catch (error) {
      console.error('Gagal mengirim laporan ke API:', error)
      throw error // Lempar error agar bisa ditangkap oleh toast/alert di halaman form
    }
  }
  // Tambahkan di bawah fungsi tambahLaporanBaru pada src/stores/data.js
  const updateLaporan = async (id, payloadLaporan) => {
    try {
      // 1. Kirim perubahan ke API backend (sesuaikan method update di model/service Laporan Anda, biasanya .update atau .put)
      const response = await Laporan.update(id, payloadLaporan)

      // 2. Refresh daftar laporan dari server
      await rekapStore.getTotalLaporan()

      // 3. Perbarui data di state lokal Pinia & localStorage
      const index = daftarLaporan.value.findIndex((item) => item.id == id)
      if (index !== -1) {
        const dataTerupdate = response.data?.laporan || response.data || payloadLaporan
        daftarLaporan.value[index] = { ...daftarLaporan.value[index], ...dataTerupdate }
        localStorage.setItem('daftarLaporan', JSON.stringify(daftarLaporan.value))
      }

      return response
    } catch (error) {
      console.error('Gagal memperbarui laporan ke API:', error)
      throw error
    }
  }

  return { tambahLaporanBaru, daftarLaporan, updateLaporan, getLaporanById }
})

// // KODE DATA FORM lama

export const dataGuruTugas = defineStore('guru', () => {
  // 1. Ubah nilai awal menjadi objek kosong atau ambil dari localStorage jika ada (agar aman saat refresh)
  const detailData = ref(JSON.parse(localStorage.getItem('profile')) || {})
  // Tambahkan fungsi ini di dalam store dataGuruTugas
  const updateFoto = (file) => {
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      // 1. Update properti image_url di dalam detailData
      detailData.value.image_url = e.target.result

      // 2. Simpan kembali detailData yang sudah diperbarui ke localStorage
      localStorage.setItem('profile', JSON.stringify(detailData.value))
    }
    reader.readAsDataURL(file)
  }

  const bulanHijri = [
    {
      bulan: 'Dzul Qadah',
      no: 11,
    },
    {
      bulan: 'Dzul Hijjah',
      no: 12,
    },
    {
      bulan: 'Muharram',
      no: 1,
    },
    {
      bulan: 'Safar',
      no: 2,
    },
    {
      bulan: 'Rabiul Awal',
      no: 15,
    },
    {
      bulan: 'Jumadal Akhirah',
      no: 6,
    },
  ]
  // Tambahkan optional chaining (?.) agar tidak error saat detailData masih kosong
  const waliKelas = computed(() => detailData.value?.wali_kelas || [])
  const guruFan = computed(() => detailData.value?.guru_fan || [])

  // 2. Buat fungsi (action) untuk mengambil data dari API dan menyimpannya ke detailData
  const getProfileGuru = async () => {
    const response = await Profile.get() // Sesuaikan nama fungsi API profile Anda
    const dataApi = response.data?.gt || response.data?.data?.gt || {} // Sesuaikan dengan struktur JSON backend Anda

    // Simpan ke state Pinia
    detailData.value = dataApi

    // Opsional: Simpan juga ke localStorage agar data tidak hilang saat halaman di-refresh (F5)
    localStorage.setItem('profile', JSON.stringify(dataApi))
  }

  return { detailData, waliKelas, guruFan, bulanHijri, getProfileGuru, updateFoto }
})

export const useThemeStore = defineStore('theme', () => {
  // Ambil tema awal dari localStorage atau gunakan preferensi sistem OS
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'mydark' : 'mylight'
  }

  const currentTheme = ref(getInitialTheme())

  // Fungsi untuk menerapkan tema ke elemen HTML root
  const initTheme = () => {
    document.documentElement.setAttribute('data-theme', currentTheme.value)
  }

  // Fungsi untuk mengganti tema (Toggle)
  const toggleTheme = () => {
    currentTheme.value = currentTheme.value === 'mylight' ? 'mydark' : 'mylight'
    document.documentElement.setAttribute('data-theme', currentTheme.value)
    localStorage.setItem('theme', currentTheme.value)
  }

  return {
    currentTheme,
    initTheme,
    toggleTheme,
  }
})
