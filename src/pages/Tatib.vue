<script setup>
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import { ref, onMounted } from 'vue'
import TombolKembali from '@/components/TombolKembali.vue'

const loading = ref(true)

onMounted(() => {
  // Simulasi loading
  setTimeout(() => {
    loading.value = false
  }, 1000)
})
</script>

<template>
  <section>
    <LoadingIndicator v-if="loading" />
    <div
      class="relative mx-auto my-0 flex max-w-109.5 flex-col justify-between overflow-hidden bg-linear-to-b from-green-900 to-green-500 font-sans shadow-xl"
    >
      <!-- 🎨 Dekorasi Motif Lingkaran Latar Belakang -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <!-- Lingkaran Kuning Kiri Atas -->

        <div
          class="absolute -top-24 -left-20 h-68 w-68 rounded-full border-26 opacity-50 border-[#c8d831]/85"
        ></div>

        <!-- Lingkaran Besar Hijau Muda Tengah -->
        <div
          class="absolute bottom-90 right-1/2 -translate-x-1/4 h-42 w-42 rounded-full bg-[#389b48]/45"
        ></div>

        <!-- Lingkaran Kuning Kanan Atas -->
        <div
          class="absolute -top-1 -right-24 h-34 w-34 rounded-full border-24 border-[#c8d831]/85"
        ></div>

        <!-- Lengkungan Hijau Gelap Bawah Kanan -->
        <div class="absolute top-36 -right-14 h-44 w-44 rounded-full bg-green-950/30"></div>
      </div>
      <div
        class="relative z-10 mt-20 pt-3 px-2.5 pb-17 rounded-t-2xl bg-primary-content shadow-[0_-10px_25px_rgba(0,0,0,0.08)]"
      >
        <div
          class="card min-h-screen pt-3 px-2.5 pb-17 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-sans"
        >
          <!-- HEADER -->
          <div class="flex justify-between items-center gap-3 w-full">
            <TombolKembali />
            <div
              class="w-full text-center bg-base-100 px-4 py-2 rounded-lg border border-dashed border-gray-300"
            >
              <h2 class="font-bold text-gray-800">Tata Tertib GT</h2>
            </div>
          </div>

          <!-- JUDUL UTAMA -->
          <div class="w-full text-center px-2">
            <h2 class="font-extrabold text-base text-green-900 leading-snug">
              TATA TERTIB GURU TUGAS ( GT )<br />
              PONDOK PESANTREN SYAICHONA MOH. CHOLIL
            </h2>
          </div>

          <!-- KONTEN PASAL -->
          <div class="w-full flex flex-col gap-4 text-sm text-gray-700">
            <!-- PASAL I -->
            <div class="bg-base-100 p-4 rounded-2xl shadow-xs border border-gray-100">
              <div class="text-center mb-3 border-b border-gray-200 pb-2">
                <h3 class="font-bold text-green-800">PASAL I</h3>
                <p class="font-semibold text-xs text-gray-600">KEWAJIBAN - KEWAJIBAN</p>
              </div>
              <ol class="list-decimal pl-5 space-y-2 text-xs leading-relaxed text-justify">
                <li>
                  Melaksanakan tugas mengajar di Madrasah tempat tugas menurut ketentuan-ketentuan
                  yang ditetapkan oleh PJGT atau Kepala Madrasah.
                </li>
                <li>Berakhlaqul karimah dalam tingkah laku, perkataan dan berpakaian.</li>
                <li>
                  Memberikan laporan kepada Pengurus Guru Tugas PP. Syaichona Moh. Cholil sesuai
                  dengan ketentuan.
                </li>
                <li>Menjaga nama baik Madrasah yang ditempati.</li>
                <li>Selalu berpakaian sopan dan rapi sesuai dengan muru'ah seorang guru.</li>
                <li>Memberi teladan yang baik kepada murid dan masyarakat.</li>
                <li>
                  Menghindari perilaku yang melanggar syara' dan adat istiadat yang tidak baik.
                </li>
                <li>
                  Berambut pendek yakni belakang tidak menyentuh leher baju dan bagian samping tidak
                  menyentuh daun telinga.
                </li>
                <li>
                  Memenuhi panggilan Pengurus Pondok Pesantren dan pengurus urusan guru tugas.
                </li>
                <li>
                  Mengikuti rapat guru tugas di Pondok Pesantren Syaichona Moh. Cholil sesuai
                  ketentuan.
                </li>
                <li>Selalu berkopyah terutama pada waktu mengajar dan bepergian.</li>
                <li>Minta izin pada PJGT apabila akan pulang atau bepergian.</li>
              </ol>
            </div>

            <!-- PASAL II -->
            <div class="bg-base-100 p-4 rounded-2xl shadow-xs border border-gray-100">
              <div class="text-center mb-3 border-b border-gray-200 pb-2">
                <h3 class="font-bold text-red-700">PASAL II</h3>
                <p class="font-semibold text-xs text-gray-600">LARANGAN - LARANGAN</p>
              </div>
              <ol class="list-decimal pl-5 space-y-2 text-xs leading-relaxed text-justify">
                <li>Melakukan perbuatan yang melanggar syara'.</li>
                <li>Melakukan perbuatan yang dapat merusak muru'ah guru.</li>
                <li>
                  Melakukan perbuatan dan atau mengeluarkan kata-kata yang dapat menimbulkan fitnah.
                </li>
                <li>Menyampaikan penderitaan tugas kepada walinya atau orang tuanya.</li>
                <li>Tidak mengajar dengan alasan yang kurang penting.</li>
                <li>Menjadi anggota klub/organisasi apapun ditempat tugas.</li>
                <li>Mengemudi kendaraan bermotor.</li>
                <li>Memegang uang Lembaga atau menjadi Bendahara.</li>
                <li>Bermain Game Online baik yang gratis apalagi berbayar.</li>
                <li>Bertransaksi dengan Pinjaman Online.</li>
                <li>Membicarakan perempuan yang tidak ada hubungannya dengan tugas.</li>
                <li>
                  Memberi/menerima surat atau barang apapun kepada/dari perempuan yang bukan
                  mahramnya.
                </li>
                <li>Meninggalkan tempat tugas tanpa sepengetahuan PJGT.</li>
              </ol>
            </div>

            <!-- PASAL III -->
            <div class="bg-base-100 p-4 rounded-2xl shadow-xs border border-gray-100">
              <div class="text-center mb-3 border-b border-gray-200 pb-2">
                <h3 class="font-bold text-amber-700">PASAL III</h3>
                <p class="font-semibold text-xs text-gray-600">SANKSI / TA'ZIRAN</p>
              </div>
              <p class="text-xs mb-2 leading-relaxed">
                Guru tugas yang melanggar ketentuan-ketentuan di atas akan mendapat sanksi/ta'ziran
                antara lain :
              </p>
              <ol class="list-decimal pl-5 space-y-2 text-xs leading-relaxed text-justify">
                <li>Ditarik dari tempat tugas dan diskors di pondok pesantren.</li>
                <li>Ditarik dari tempat tugas dan tugasnya tidak sah.</li>
                <li>Ditarik dari tempat tugas dan diserahkan kembali kepada walinya.</li>
                <li>Diperpanjang masa tugasnya.</li>
                <li>Dianggap belum melaksanakan tugas.</li>
                <li>
                  Guru tugas yang mendapat ta'zir, ditarik dari tempat tugas sedangkan masa tugasnya
                  belum selesai, maka diwajibkan melaksanakan tugas pada tahun berikutnya serta
                  ijazahnya dibekukan sampai tugasnya dinyatakan selesai.
                </li>
              </ol>
            </div>

            <!-- PENGESAHAN -->
            <div
              class="bg-base-100 p-4 rounded-2xl shadow-xs border border-gray-100 text-xs text-gray-700"
            >
              <div class="flex justify-end mb-4">
                <div class="text-left">
                  <p>Disahkan di : Bangkalan</p>
                  <p>Pada Tanggal : 26 April 2025</p>
                </div>
              </div>

              <p class="text-center font-medium mb-3">Mengetahui</p>

              <div class="grid grid-cols-2 gap-2 text-center">
                <div class="flex flex-col justify-between h-28">
                  <p class="leading-tight">
                    Ketua Umum Ponpes<br />
                    Syaichona Moh. Cholil
                  </p>
                  <p class="font-bold underline mt-auto">RKH. MOH. NASIH ASCHAL</p>
                </div>
                <div class="flex flex-col justify-between h-28">
                  <p class="leading-tight">
                    Koordinator UGT<br />
                    Ponpes Syaichona Moh. Cholil
                  </p>
                  <p class="font-bold underline mt-auto">ACHMAD HAFSIN, M.Pd</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
