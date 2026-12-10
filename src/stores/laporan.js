import { defineStore } from 'pinia'

import { ref } from 'vue'
import Laporan from '@/model/Laporan.js'
import { useRekapLaporan } from './rekap.js'

export const useLaporanStore = defineStore('laporan', () => {
  const loading = ref(false)

  // Pastikan Anda sudah mengimpor service API laporan di bagian atas file, misalnya:
  // import Laporan from '@/services/Laporan'
  const rekapStore = useRekapLaporan()
  // Di dalam useLaporanStore (src/stores/data.js)
  const getLaporanById = async (id) => {
    try {
      loading.value = true
      // Sesuaikan dengan method get detail di model Laporan Anda (misal: Laporan.getById(id) atau Laporan.show(id))
      const response = await Laporan.getById(id)
      return response.data?.laporan || response.data
    } catch (error) {
      console.error('Gagal mengambil detail laporan:', error)
      throw error
    } finally {
      loading.value = false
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

  return { tambahLaporanBaru, daftarLaporan, updateLaporan, getLaporanById, loading }
})
