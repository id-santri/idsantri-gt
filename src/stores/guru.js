import { defineStore } from 'pinia'

import { ref, computed } from 'vue'
import Profile from '@/model/Profile.js'

export const dataGuruTugas = defineStore(
  'guru',
  () => {
    // 1. Ubah nilai awal menjadi objek kosong
    const detailData = ref({})
    // Tambahkan fungsi ini di dalam store dataGuruTugas
    const updateFoto = (file) => {
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        // 1. Update properti image_url di dalam detailData
        detailData.value.image_url = e.target.result
      }
      reader.readAsDataURL(file)
    }

    const bulanHijri = [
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
        no: 3,
      },
      {
        bulan: 'Jumadal Akhirah',
        no: 6,
      },
      {
        bulan: 'Dzul Qadah',
        no: 11,
      },
      {
        bulan: 'Dzul Hijjah',
        no: 12,
      },
    ]
    // Tambahkan optional chaining (?.) agar tidak error saat detailData masih kosong
    const waliKelas = computed(() => detailData.value?.wali_kelas || [])
    const guruFan = computed(() => detailData.value?.guru_fan || [])

    // 2. Buat fungsi (action) untuk mengambil data dari API dan menyimpannya ke detailData
    const getProfileGuru = async () => {
      const response = await Profile.get() // Sesuaikan nama fungsi API profile Anda
      const dataApi = response.data?.gt || response.gt || {} // Sesuaikan dengan struktur JSON backend Anda

      // Simpan ke state Pinia
      detailData.value = dataApi
    }

    return { detailData, waliKelas, guruFan, bulanHijri, getProfileGuru, updateFoto }
  },
  {
    persist: true,
  },
)
