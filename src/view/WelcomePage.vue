<template>
  <div
    class="welcome-container d-flex flex-column justify-content-center align-items-center text-center py-4"
  >
    <div class="background-overlay"></div>

    <div class="card shadow-lg p-4">
      <img
        src="@/assets/image/logo-dinas.png"
        alt="Logo Dinas"
        class="mx-auto mb-3 logo-welcome"
      />
      <h1 class="text-success mb-2 welcome-title">
        Selamat Datang di SI-DAKUM
      </h1>
      <p class="lead mb-3 welcome-lead-text">
        Sistem Informasi Pengelolaan Data Industri Kecil dan Menengah Dinas
        Perindustrian, Perdagangan, Koperasi dan UKM Provinsi Riau.
      </p>

      <div class="check-status-section mt-4 py-3 px-4">
        <h3 class="mb-2 text-secondary status-check-title">
          Cek Status Pendaftaran IKM/UKM Anda
        </h3>
        <p class="text-muted status-check-text">
          Masukkan Nomor Izin Usaha (NIB) atau Kode Unik Pendaftaran:
        </p>
        <div class="input-group mb-3 mx-auto input-group-responsive">
          <input
            type="text"
            class="form-control form-control-lg"
            placeholder="Contoh: NIB123456789"
            v-model="registrationCode"
            @keyup.enter="checkStatus"
            aria-label="Kode Pendaftaran"
          />
          <button
            class="btn btn-success btn-lg"
            type="button"
            @click="checkStatus"
            :disabled="isLoadingStatus"
          >
            <span
              v-if="isLoadingStatus"
              class="spinner-border spinner-border-sm"
              role="status"
              aria-hidden="true"
            ></span>
            {{ isLoadingStatus ? " Mencari..." : "Cek Status" }}
          </button>
        </div>

        <div v-if="statusMessage" class="status-result-container">
          <p :class="statusTypeClass" class="status-message-responsive mb-0">
            {{ statusMessage }}
            <a
              v-if="foundProfile"
              href="#"
              @click.prevent="showDetailModal = true"
              class="ms-2 fw-bold"
              >Lihat Detail</a
            >
          </p>
        </div>
      </div>

      <hr class="my-3" />
      <h3 class="mb-3 text-success access-title">Pilih Jenis Akses</h3>
      <div class="row justify-content-center g-3">
        <div class="col-md-6 col-12 mb-3 mb-md-0">
          <div class="card h-100 p-3 border-success access-card">
            <h5 class="card-title text-success access-card-title">
              Untuk Staf Dinas
            </h5>
            <p class="card-text text-muted access-card-text">
              Akses penuh untuk pengelolaan data IKM/UKM.
            </p>
            <router-link
              to="/staff-login"
              class="btn btn-success mt-auto btn-responsive"
            >
              Login Staf Dinas
            </router-link>
          </div>
        </div>
        <div class="col-md-6 col-12">
          <div class="card h-100 p-3 border-primary access-card">
            <h5 class="card-title text-primary access-card-title">
              Untuk Pelaku Usaha
            </h5>
            <p class="card-text text-muted access-card-text">
              Daftarkan usaha Anda atau cek status pendaftaran.
            </p>
            <router-link
              to="/usaha-login"
              class="btn btn-primary mt-auto btn-responsive"
            >
              Daftar / Login Pelaku Usaha
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="showDetailModal && foundProfile"
      class="modal-backdrop fade show"
    ></div>
    <div
      v-if="showDetailModal && foundProfile"
      class="modal fade show"
      tabindex="-1"
      style="display: block"
      @click.self="showDetailModal = false"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-light">
            <h5 class="modal-title">
              <i class="bi bi-info-circle-fill text-success me-2"></i>
              Detail Informasi Usaha
            </h5>
            <button
              type="button"
              class="btn-close"
              @click="showDetailModal = false"
            ></button>
          </div>
          <div class="modal-body p-4 p-lg-5">
            <div class="text-center mb-4">
              <h2 class="fw-bold mb-1">
                {{ foundProfile.profil.nama_usaha }}
              </h2>
              <span class="badge bg-success">Terdaftar & Aktif</span>
            </div>

            <div class="d-flex justify-content-center">
              <table class="table table-borderless profile-table">
                <tbody>
                  <tr>
                    <td class="label-column text-muted">Pemilik / PJ</td>
                    <td>: {{ foundProfile.profil.nama_pemilik }}</td>
                    <td class="label-column text-muted ps-md-6">Kontak</td>
                    <td>: {{ foundProfile.profil.telepon }}</td>
                  </tr>
                  <tr>
                    <td class="label-column text-muted">Alamat</td>
                    <td>: {{ foundProfile.profil.alamat }}</td>
                    <td class="label-column text-muted ps-md-6">
                      Tahun Berdiri
                    </td>
                    <td>: {{ foundProfile.profil.tahun_berdiri }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <hr class="my-4" />

            <div class="text-center">
              <div
                v-if="
                  (foundProfile.url_foto_produk &&
                    foundProfile.url_foto_produk.length > 0) ||
                  foundProfile.url_foto_lokasi
                "
              >
                <h5 class="mb-4">Galeri Foto</h5>
                <div v-if="foundProfile.url_foto_lokasi" class="mb-4">
                  <h6 class="text-muted">Foto Lokasi Usaha</h6>
                  <img
                    :src="foundProfile.url_foto_lokasi"
                    alt="Foto Lokasi Usaha"
                    class="img-fluid rounded shadow-sm"
                    style="max-height: 250px"
                  />
                </div>
                <div
                  v-if="
                    foundProfile.url_foto_produk &&
                    foundProfile.url_foto_produk.length > 0
                  "
                >
                  <h6 class="text-muted mt-4">Foto Produk</h6>
                  <div class="d-flex flex-wrap gap-3 justify-content-center">
                    <div
                      v-for="(url, index) in foundProfile.url_foto_produk"
                      :key="'produk-' + index"
                    >
                      <img
                        :src="url"
                        :alt="'Foto Produk ' + (index + 1)"
                        class="img-thumbnail"
                        style="width: 130px; height: 130px; object-fit: cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <p v-else class="text-muted text-center mt-3">
                Tidak ada foto yang diunggah.
              </p>
            </div>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="showDetailModal = false"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import supabase from "@/supabaseClient";
import { ref, computed } from "vue";

export default {
  name: "WelcomePage",
  setup() {
    // State Management untuk semua fungsionalitas halaman
    const registrationCode = ref("");
    const statusMessage = ref("");
    const statusType = ref("");
    const isLoadingStatus = ref(false);
    const foundProfile = ref(null);
    const showDetailModal = ref(false);

    const statusTypeClass = computed(() => ({
      "text-success": statusType.value === "success",
      "text-danger": statusType.value === "danger",
      "text-info": statusType.value === "info",
    }));

    // Fungsi untuk Cek Status ke Supabase
    const checkStatus = async () => {
      statusMessage.value = "";
      foundProfile.value = null;
      if (!registrationCode.value.trim()) {
        statusMessage.value = "Mohon masukkan kode pendaftaran.";
        statusType.value = "info";
        return;
      }
      isLoadingStatus.value = true;
      try {
        const searchCode = registrationCode.value.trim();
        const { data, error } = await supabase
          .from("profil_ikm")
          .select("profil, url_foto_produk, url_foto_lokasi")
          .eq("profil->>nomor_izin", searchCode)
          .eq("status", "Terkonfirmasi") // <-- BARIS INI DITAMBAHKAN
          .maybeSingle();
        if (error) throw error;
        if (data) {
          statusMessage.value = "Usaha tersebut terdaftar.";
          statusType.value = "success";
          foundProfile.value = data;
        } else {
          statusMessage.value = `Kode "${searchCode}" tidak ditemukan.`;
          statusType.value = "danger";
        }
      } catch (error) {
        console.error("Error saat cek status:", error);
        statusMessage.value = "Terjadi kesalahan pada sistem. Coba lagi nanti.";
        statusType.value = "danger";
      } finally {
        isLoadingStatus.value = false;
      }
    };

    // Return semua yang dibutuhkan oleh template
    return {
      registrationCode,
      statusMessage,
      statusType,
      statusTypeClass,
      isLoadingStatus,
      foundProfile,
      showDetailModal,
      checkStatus,
    };
  },
};
</script>

<style scoped>
/* Salin semua style lama Anda ke sini */
.welcome-container {
  min-height: 100vh;
  padding: 15px 20px;
  background-image: url(@/assets/image/bg-melayu.png);
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.background-overlay {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 0;
}
.card {
  position: relative;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  max-width: 700px;
  width: 100%;
  padding: 2rem;
}
.logo-welcome {
  width: 120px;
  height: auto;
  object-fit: contain;
}
.welcome-title {
  font-size: 2.2rem;
  margin-bottom: 0.8rem !important;
}
.welcome-lead-text {
  font-size: 1.1em;
  margin-bottom: 1.2rem !important;
}
.status-check-title {
  font-size: 1.5rem;
}
.status-check-text {
  font-size: 0.95rem;
}
.status-message-responsive {
  font-size: 0.85em;
}
.access-title {
  font-size: 1.5rem;
}
.access-card-title {
  font-size: 1.1em;
}
.access-card-text {
  font-size: 0.9em;
}
.input-group-responsive {
  width: 100%;
  max-width: 380px;
}
.form-control.form-control-lg,
.btn-lg {
  height: 48px;
  font-size: 1.1em;
}
.btn-outline-success {
  border-width: 2px;
}
.access-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
}
.btn-responsive {
  padding: 10px 22px;
  font-size: 1.1em;
}
@media (max-width: 991.98px) {
  .card {
    padding: 1.8rem;
    max-width: 600px;
  }
  .logo-welcome {
    width: 100px;
  }
  .welcome-title {
    font-size: 1.8rem;
  }
  .welcome-lead-text {
    font-size: 0.95rem;
  }
  .status-check-title {
    font-size: 1.3rem;
  }
  .status-check-text {
    font-size: 0.85rem;
  }
  .form-control.form-control-lg,
  .btn-lg {
    height: 42px;
    font-size: 0.95em;
  }
  .access-title {
    font-size: 1.3rem;
  }
  .access-card-title {
    font-size: 1.05rem;
  }
  .access-card-text {
    font-size: 0.85rem;
  }
  .btn-responsive {
    padding: 8px 18px;
    font-size: 0.95em;
  }
}
@media (max-width: 767.98px) {
  .welcome-container {
    padding: 15px;
  }
  .card {
    padding: 1.5rem;
    max-width: 95%;
  }
  .logo-welcome {
    width: 90px;
    margin-bottom: 1rem !important;
  }
  .welcome-title {
    font-size: 1.4rem;
    margin-bottom: 0.7rem !important;
  }
  .welcome-lead-text {
    font-size: 0.8rem;
    margin-bottom: 1rem !important;
  }
  .check-status-section {
    padding: 15px;
  }
  .status-check-title {
    font-size: 1.1rem;
  }
  .status-check-text {
    font-size: 0.75rem;
  }
  .input-group-responsive {
    max-width: none;
  }
  .form-control.form-control-lg,
  .btn-lg {
    height: 38px;
    font-size: 0.9em;
  }
  .status-message-responsive {
    font-size: 0.7em;
  }
  .access-title {
    font-size: 1.1rem;
  }
  .access-card-title {
    font-size: 0.9em;
  }
  .access-card-text {
    font-size: 0.7em;
  }
  .btn-responsive {
    padding: 7px 12px;
    font-size: 0.85em;
  }
}
@media (max-width: 575.98px) {
  .welcome-container {
    padding: 10px;
  }
  .card {
    padding: 1rem;
  }
  .logo-welcome {
    width: 80px;
  }
  .welcome-title {
    font-size: 1.2rem;
  }
  .welcome-lead-text {
    font-size: 0.65rem;
  }
  .check-status-section {
    padding: 10px;
  }
  .status-check-title {
    font-size: 1rem;
  }
  .status-check-text {
    font-size: 0.6em;
  }
  .form-control.form-control-lg,
  .btn-lg {
    height: 32px;
    font-size: 0.75em;
  }
  .status-message-responsive {
    font-size: 0.55em;
  }
  .access-title {
    font-size: 1rem;
  }
  .access-card-title {
    font-size: 0.8em;
  }
  .access-card-text {
    font-size: 0.55em;
  }
  .btn-responsive {
    padding: 5px 10px;
    font-size: 0.75em;
  }
}

/* --- Style untuk Modal --- */
.status-result-container {
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-backdrop {
  background-color: rgba(0, 0, 0, 0.6);
}
.modal-content {
  border-radius: 0.5rem;
  border: none;
}
.modal-header {
  border-bottom: 1px solid #dee2e6;
}
.profile-table {
  width: auto; /* Agar lebar tabel sesuai konten */
}
.profile-table .label-column {
  width: 120px; /* Lebar kolom label disesuaikan */
  font-weight: 600;
  vertical-align: top;
}
.profile-table td {
  text-align: left;
  padding: 0.4rem;
}
.img-thumbnail {
  border: 1px solid #dee2e6;
  border-radius: 0.25rem;
  padding: 0.25rem;
}
</style>
