<template>
  <div class="faq-container">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-9">
          <div class="text-center mb-5">
            <i
              class="bi bi-patch-question-fill display-3 text-success mb-3"
            ></i>
            <h1 class="display-5 fw-bold">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h1>
            <p class="lead text-muted">
              Temukan jawaban atas pertanyaan umum seputar sistem SI-DAKUM di
              bawah ini.
            </p>
          </div>

          <div class="accordion" id="faqAccordion">
            <div
              v-for="(faq, index) in faqs"
              :key="index"
              class="accordion-item shadow-sm mb-3"
            >
              <h2 class="accordion-header" :id="`heading-${index}`">
                <button
                  class="accordion-button collapsed fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  :data-bs-target="`#collapse-${index}`"
                  aria-expanded="false"
                  :aria-controls="`collapse-${index}`"
                >
                  {{ faq.question }}
                </button>
              </h2>
              <div
                :id="`collapse-${index}`"
                class="accordion-collapse collapse"
                :aria-labelledby="`heading-${index}`"
              >
                <!-- Atribut data-bs-parent telah dihapus dari elemen ini -->
                <div class="accordion-body text-start">
                  <p v-html="faq.answer"></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const faqs = ref([
  {
    question: "Apa itu SI-DAKUM dan apa tujuannya?",
    answer:
      "SI-DAKUM adalah singkatan dari Sistem Informasi Pengelolaan Data Industri Kecil dan Menengah. Tujuan utama sistem ini adalah untuk menciptakan sebuah basis data terpusat yang akurat dan terkini mengenai seluruh pelaku IKM/UKM di bawah naungan Dinas Perindustrian, Perdagangan, Koperasi dan UKM Provinsi Riau. Dengan data yang valid, pemerintah dapat merancang program pembinaan, pelatihan, dan bantuan yang lebih tepat sasaran.",
  },
  {
    question: "Apa manfaat utama mendaftarkan usaha saya di SI-DAKUM?",
    answer:
      "Dengan terdaftar di SI-DAKUM, usaha Anda akan secara resmi masuk ke dalam database pemerintah. Ini membuka banyak peluang, seperti:<br>• Kemudahan akses informasi program pelatihan, pameran, dan seminar.<br>• Menjadi prioritas dalam program bantuan modal atau peralatan.<br>• Meningkatkan kredibilitas dan visibilitas usaha Anda di mata pemerintah dan calon mitra bisnis.",
  },
  {
    question: "Siapa saja yang bisa menggunakan sistem ini?",
    answer:
      "Sistem ini dirancang untuk dua kelompok pengguna utama:<br>1. <strong>Pelaku Usaha IKM/UKM:</strong> Individu atau badan usaha yang ingin mendaftarkan, memperbarui, dan mengelola data usahanya secara mandiri.<br>2. <strong>Staf Dinas:</strong> Petugas dari Dinas Perindustrian, Perdagangan, Koperasi dan UKM Provinsi Riau yang bertugas untuk memverifikasi data, mengelola informasi, dan membuat pengumuman.",
  },
  {
    question: "Berapa lama proses verifikasi data setelah saya mendaftar?",
    answer:
      "Setelah Anda mengirimkan formulir pendaftaran profil usaha, data Anda akan masuk ke dalam antrean verifikasi. Staf kami akan memeriksa kelengkapan dan keabsahan data serta dokumen yang Anda unggah. Proses ini biasanya memakan waktu sekitar <strong>3 hingga 7 hari kerja</strong>, tergantung pada volume pendaftaran. Anda dapat memantau status pendaftaran Anda melalui halaman dasbor setelah login.",
  },
  {
    question: "Apakah data yang saya masukkan dijamin keamanannya?",
    answer:
      "Tentu saja. Kami sangat serius dalam menjaga keamanan data Anda. SI-DAKUM dibangun di atas platform yang aman dan semua data yang dikirimkan dienkripsi. Data Anda hanya akan digunakan untuk keperluan resmi Dinas terkait program pembinaan dan tidak akan dibagikan kepada pihak ketiga tanpa izin Anda, sesuai dengan peraturan perundang-undangan yang berlaku.",
  },
  {
    question:
      "Saya sudah mengisi profil, bisakah saya mengubahnya di kemudian hari?",
    answer:
      "Ya, Anda dapat memperbarui sebagian besar data profil Anda kapan saja melalui dasbor pengguna setelah login. Namun, beberapa data krusial seperti Nomor Induk Berusaha (NIB) mungkin akan dikunci setelah diverifikasi oleh staf kami. Jika Anda perlu mengubah data yang terkunci, Anda dapat mengajukan permohonan perubahan melalui fitur 'Hubungi Kami'.",
  },
  {
    question: "Format dokumen apa saja yang diterima untuk diunggah?",
    answer:
      "Sistem menerima dokumen pendukung dalam format digital yang umum digunakan. Pastikan file Anda dalam format <strong>PDF, JPG, JPEG, atau PNG</strong>. Untuk kelancaran proses unggah, kami sarankan ukuran setiap file tidak lebih dari <strong>2 MB</strong>.",
  },
  {
    question: "Bagaimana jika pendaftaran profil saya ditolak?",
    answer:
      "Jika status pendaftaran Anda ditolak, biasanya akan disertai dengan alasan penolakan yang dapat Anda lihat di dasbor atau melalui notifikasi. Alasan umum penolakan adalah data yang tidak lengkap, dokumen yang tidak jelas atau tidak valid, atau ketidaksesuaian antara data yang diisi dengan dokumen pendukung. Anda dapat memperbaiki data sesuai catatan dari verifikator dan mengirimkannya kembali.",
  },
]);
</script>

<style scoped>
.faq-container {
  background-color: #f8f9fa;
  flex-grow: 1;
}

.accordion-item {
  border: none;
  border-radius: 0.75rem;
  overflow: hidden;
  background-color: #ffffff;
}

.accordion-header {
  font-size: 1.1rem;
}

.accordion-button {
  background-color: #ffffff;
  color: #343a40;
  padding: 1.25rem 1.5rem;
  transition: background-color 0.3s ease;
}

.accordion-button:hover {
  background-color: #f1f3f5;
}

.accordion-button:not(.collapsed) {
  color: #ffffff;
  background-color: #28a745;
  box-shadow: none;
}

.accordion-button:focus {
  z-index: 3;
  border-color: transparent;
  outline: 0;
  box-shadow: 0 0 0 0.25rem rgba(40, 167, 69, 0.25);
}

/* Kustomisasi ikon panah */
.accordion-button::after {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23343a40'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
  transition: transform 0.3s ease;
}

.accordion-button:not(.collapsed)::after {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23ffffff'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
  transform: rotate(-180deg);
}

.accordion-body {
  padding: 1.5rem;
  background-color: #ffffff;
  border-top: 1px solid #e9ecef;
}

.accordion-body p {
  line-height: 1.8;
  color: #495057;
}
</style>
