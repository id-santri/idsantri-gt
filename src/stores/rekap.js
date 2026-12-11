import { defineStore } from 'pinia'

import { ref, computed } from 'vue'
import Laporan from '@/model/Laporan.js'

export const useRekapLaporan = defineStore(
  'rekap-laporan',
  () => {
    const loading = ref(false)

    const daftarLaporan = ref(JSON.parse(localStorage.getItem('daftarLaporan')) || [])
    const detailLaporan = ref(null)
    const getTotalLaporan = async () => {
      try {
        loading.value = true
        const response = await Laporan.getAll() // Sesuaikan nama fungsi API profile Anda
        const dataApi = response.data?.laporan || [] // Sesuaikan dengan struktur JSON backend Anda
        daftarLaporan.value = dataApi
        // Simpan ke localStorage agar data tidak hilang saat halaman di-refresh (F5)
        localStorage.setItem('daftarLaporan', JSON.stringify(dataApi))
        console.log('Daftar Laporan berhasil diperbarui:', dataApi)
      } catch (error) {
        console.error('Error fetching laporan data:', error)
      } finally {
        loading.value = false
      }
    }

    // Tambahkan fungsi untuk fetch detail berdasarkan ID
    const getDetailLaporan = async (id) => {
      try {
        loading.value = true
        detailLaporan.value = null // Reset data lama saat memuat ID baru
        // Sesuaikan nama method di model/Laporan.js Anda (misal: getById, show, atau find)
        const response = await Laporan.getById(id)

        // Sesuaikan dengan struktur JSON response detail dari backend Anda
        detailLaporan.value = response.data?.laporan || response.data
        console.log('Detail laporan berhasil dimuat:', detailLaporan.value)
      } catch (error) {
        console.error('Error fetching detail laporan:', error)
      } finally {
        loading.value = false
      }
    }

    // Hitung total panjang array agar bisa dipanggil di Dashboard
    const totalLaporan = computed(() => {
      return daftarLaporan.value.filter((item) => item.id !== null).length
    })

    return {
      daftarLaporan,
      totalLaporan,
      getTotalLaporan,
      getDetailLaporan,
      detailLaporan,
      loading,
    }
  },
  {
    persist: true,
  },
)
