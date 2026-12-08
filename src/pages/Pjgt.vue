<script setup>
import { ref } from 'vue'
import { dataGuruTugas } from '../stores/data'
import { useRouter } from 'vue-router'

const router = useRouter()
const data = dataGuruTugas()

const idGt = ref('1448001')
const nama = ref('KH. Karom')
const umur = ref('')
const alamat = ref('Jl. Merdeka No. 123 Kota Contoh, Provinsi Contoh, 12345')
const tahunAjaran = ref('1448-1449 H')
</script>

<template>
  <section>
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
          class="card min-h-screen pt-3 px-2.5 pb-17 mb-6 relative bg-base-200 rounded-3xl w-full max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col items-center sm:items-start gap-6 font-san"
        >
          <!-- HEADER -->
          <div class="flex justify-between items-center w-full">
            <div class="flex items-baseline">
              <button
                @click="router.back()"
                type="button"
                class="bg-primary hover:bg-[#152a21] text-white text-[clamp(10px,2cqw,12px)] font-semibold px-4 py-2 rounded-lg flex items-center gap-1 transition duration-200 cursor-pointer"
              >
                <svg xmlns="http://w3.org" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                  <path
                    fill-rule="evenodd"
                    d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                    clip-rule="evenodd"
                  />
                </svg>
                Kembali
              </button>
            </div>
            <!-- <h2 class="text-lg font-bold text-base-content"">Rekap Laporan</h2> -->
          </div>
          <!-- ID Card Relatif -->

          <div class="text-sm font-bold tracking-wider text-primary uppercase">
            Penanggung Jawab GT
          </div>

          <div
            class="w-full text-center bg-base-100 py-2 rounded-lg border border-dashed border-gray-300"
          >
            <span class="text-xs font-mono text-base-content tracking-widest">ID: {{ idGt }}</span>
          </div>

          <!-- Konten Tengah: Foto & Nama -->
          <div class="flex flex-col items-center w-full">
            <div
              class="w-1/2 aspect-square rounded-full bg-gray-300 border-4 border-primary-content mb-4 overflow-hidden"
            >
              <!-- Foto di sini -->
              <img src="../assets/nzl.jpg" alt="Foto Profil" class="w-full h-full object-cover" />
            </div>
            <h2 class="text-lg text-center font-bold text-base-content truncate w-full uppercase">
              {{ nama }}
            </h2>
            <p class="text-sm text-base-content font-medium">Pengasuh PP. Darul Ulum</p>
          </div>
          <div
            class="flex-1 w-full space-y-3 text-base-content text-sm sm:text-base justify-center items-center"
          >
            <!-- Detail Teks -->
            <div class="flex-1 min-w-0">
              <div class="grid grid-cols-[80px_12px_1fr] items-baseline">
                <p class="text-[14px] opacity-60 mt-1 font-mono">Id</p>
                <p class="text-[14px] opacity-60 mt-1 font-mono">:</p>
                <!-- <p class="text-[14px] opacity-60 mt-1 font-mono">{{ guru.id }}</p> -->
              </div>
              <div class="grid grid-cols-[80px_12px_1fr] items-baseline font-medium tracking-wide">
                <p class="text-[14px] opacity-60 mt-1 font-mono">Nama</p>
                <p class="text-[14px] opacity-60 mt-1 font-mono">:</p>
                <!-- <h3 class="text-[14px] font-bold opacity-100 truncate leading-tight font-mono">
                    {{ guru.nama }}
                  </h3> -->
              </div>
              <div class="grid grid-cols-[80px_12px_1fr] items-baseline">
                <p class="text-[14px] mt-1 opacity-75 font-mono">Umur</p>
                <p class="mt-1 text-[clamp(6px,2cqw,11px)] opacity-75 font-mono">:</p>
                <!-- <p
                    class="mt-1 text-[clamp(6px,2cqw,11px)] opacity-75 font-mono"
                  >
                    {{ guru.umur }}
                  </p> -->
              </div>

              <div class="grid grid-cols-[80px_12px_1fr] items-baseline">
                <p class="mt-1 text-[clamp(6px,2cqw,11px)] opacity-75 font-mono">Tahun Ajaran</p>
                <p class="mt-1 text-[clamp(6px,2cqw,11px)] opacity-75 font-mono">:</p>
                <!-- <p
                    class="opacity-60 mt-1 text-[clamp(6px,2cqw,11px)] font-mono"
                  >
                    {{ guru.tahunAjaran }}
                  </p> -->
              </div>

              <div class="grid grid-cols-[80px_12px_1fr] items-baseline">
                <p class="opacity-60 mt-1 text-[clamp(6px,2cqw,11px)] font-mono">Tempat Tugas</p>
                <p class="opacity-60 mt-1 text-[clamp(6px,2cqw,11px)] font-mono">:</p>
                <!-- <p
                        class="opacity-60 mt-1 text-[clamp(6px,2cqw,11px)] font-mono"
                      >
                        {{ guru.tempatTugas }}
                      </p> -->
              </div>
              <div class="grid grid-cols-[80px_12px_1fr] items-baseline">
                <p class="text-[14px] opacity-60 mt-1 font-mono">Alamat</p>
                <p class="text-[14px] opacity-60 mt-1 font-mono">:</p>
                <!-- <p
                    class="text-[14px] opacity-60 mt-1 font-mono"
                  >
                    {{ guru.alamat }}
                  </p> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
