<template>
  <div class="d-flex admin-layout">
    <Sidebar />
    <div class="main-content flex-grow-1 p-4">
      <h2 class="mb-4">Manajemen Profil IKM</h2>
      <div class="card shadow-sm">
        <div
          class="card-header d-flex justify-content-between align-items-center"
        >
          <h5 class="mb-0">Data Profil IKM Terdaftar</h5>
          <input
            type="text"
            v-model="searchTerm"
            class="form-control"
            placeholder="Cari nama usaha atau pemilik..."
            style="width: 300px"
          />
        </div>
        <div class="card-body">
          <div v-if="loading" class="text-center p-5">
            <div class="spinner-border text-success"></div>
          </div>
          <div v-else class="table-responsive">
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Nama Usaha</th>
                  <th>Pemilik</th>
                  <th>Kontak</th>
                  <th>Status</th>
                  <th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredProfiles.length === 0">
                  <td colspan="5" class="text-center text-muted">
                    Tidak ada profil yang ditemukan.
                  </td>
                </tr>
                <tr v-for="profile in filteredProfiles" :key="profile.id">
                  <td>{{ profile.profil?.nama_usaha }}</td>
                  <td>{{ profile.profil?.nama_pemilik }}</td>
                  <td>{{ profile.profil?.telepon }}</td>
                  <td>
                    <span
                      class="badge"
                      :class="getStatusBadge(profile.status)"
                      >{{ profile.status }}</span
                    >
                  </td>
                  <td class="text-center">
                    <button
                      v-if="profile.status === 'Menunggu Konfirmasi'"
                      class="btn btn-sm btn-success me-2"
                      @click="confirmProfile(profile.id)"
                    >
                      Konfirmasi
                    </button>
                    <button
                      v-if="profile.status === 'Terkonfirmasi'"
                      class="btn btn-sm btn-warning me-2"
                      @click="cancelConfirmation(profile.id)"
                    >
                      Batalkan
                    </button>
                    <button
                      class="btn btn-sm btn-outline-primary"
                      @click="viewDetails(profile)"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal untuk Detail -->
  <div v-if="showModal" class="modal-backdrop fade show"></div>
  <div
    v-if="showModal"
    class="modal fade show"
    tabindex="-1"
    style="display: block"
  >
    <div
      class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"
    >
      <div v-if="selectedProfile" class="modal-content">
        <div class="modal-header bg-light">
          <h5 class="modal-title">
            Detail Lengkap: {{ selectedProfile.profil?.nama_usaha }}
          </h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>
        <div class="modal-body">
          <div class="accordion" id="profileAccordion">
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseProfil"
                >
                  1. Profil IKM
                </button>
              </h2>
              <div
                id="collapseProfil"
                class="accordion-collapse collapse show"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <table class="table table-sm table-borderless detail-table">
                    <tbody>
                      <tr>
                        <td class="label-column">Nama Usaha</td>
                        <td>: {{ selectedProfile.profil?.nama_usaha }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Nama Pemilik</td>
                        <td>: {{ selectedProfile.profil?.nama_pemilik }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Alamat</td>
                        <td>: {{ selectedProfile.profil?.alamat }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Provinsi</td>
                        <td>: {{ selectedProfile.profil?.provinsi }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Kota/Kab.</td>
                        <td>: {{ selectedProfile.profil?.kota }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Kecamatan</td>
                        <td>: {{ selectedProfile.profil?.kecamatan }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Desa/Kel.</td>
                        <td>: {{ selectedProfile.profil?.desa }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Telepon</td>
                        <td>: {{ selectedProfile.profil?.telepon }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Email</td>
                        <td>: {{ selectedProfile.profil?.email }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Nomor Izin</td>
                        <td>: {{ selectedProfile.profil?.nomor_izin }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Tahun Berdiri</td>
                        <td>: {{ selectedProfile.profil?.tahun_berdiri }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Bentuk Hukum</td>
                        <td>: {{ selectedProfile.profil?.bentuk_hukum }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseProduk"
                >
                  2. Informasi Produk
                </button>
              </h2>
              <div
                id="collapseProduk"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <table class="table table-sm table-borderless detail-table">
                    <tbody>
                      <tr>
                        <td class="label-column">Jenis Produk</td>
                        <td>: {{ selectedProfile.produk?.jenis_produk }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Kategori</td>
                        <td>: {{ selectedProfile.produk?.kategori_produk }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Deskripsi</td>
                        <td>: {{ selectedProfile.produk?.deskripsi }}</td>
                      </tr>
                      <tr>
                        <td class="label-column">Kapasitas Produksi</td>
                        <td>
                          : {{ selectedProfile.produk?.kapasitas_produksi }}
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Harga Jual</td>
                        <td>
                          : Rp
                          {{
                            selectedProfile.produk?.harga_jual?.toLocaleString(
                              "id-ID"
                            ) || "-"
                          }}
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Sertifikasi</td>
                        <td>
                          :
                          {{ selectedProfile.produk?.sertifikasi?.join(", ") }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseKeuangan"
                >
                  3. Data Keuangan
                </button>
              </h2>
              <div
                id="collapseKeuangan"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <table class="table table-sm table-borderless detail-table">
                    <tbody>
                      <tr>
                        <td class="label-column">Omzet Tahunan</td>
                        <td>
                          : Rp
                          {{
                            selectedProfile.keuangan?.omzet_tahunan?.toLocaleString(
                              "id-ID"
                            ) || "-"
                          }}
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Jumlah Aset</td>
                        <td>
                          : Rp
                          {{
                            selectedProfile.keuangan?.jumlah_aset?.toLocaleString(
                              "id-ID"
                            ) || "-"
                          }}
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Kebutuhan Modal</td>
                        <td>
                          : {{ selectedProfile.keuangan?.kebutuhan_modal }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTenagaKerja"
                >
                  4. Data Tenaga Kerja
                </button>
              </h2>
              <div
                id="collapseTenagaKerja"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <table class="table table-sm table-borderless detail-table">
                    <tbody>
                      <tr>
                        <td class="label-column">Laki-laki</td>
                        <td>
                          :
                          {{ selectedProfile.tenaga_kerja?.jumlah_laki || 0 }}
                          orang
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Perempuan</td>
                        <td>
                          :
                          {{
                            selectedProfile.tenaga_kerja?.jumlah_perempuan || 0
                          }}
                          orang
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div
              class="accordion-item"
              v-if="
                selectedProfile.riwayat_pelatihan &&
                selectedProfile.riwayat_pelatihan.length > 0
              "
            >
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapsePelatihan"
                >
                  5. Riwayat Pelatihan
                </button>
              </h2>
              <div
                id="collapsePelatihan"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <div
                    v-for="(item, index) in selectedProfile.riwayat_pelatihan"
                    :key="index"
                    class="mb-3"
                  >
                    <strong>{{ index + 1 }}. {{ item.jenis }}</strong>
                    <ul class="list-unstyled ps-3 mb-0">
                      <li>
                        <small>Penyelenggara: {{ item.penyelenggara }}</small>
                      </li>
                      <li>
                        <small>Tanggal: {{ item.tanggal }}</small>
                      </li>
                      <li>
                        <small>Dampak: {{ item.dampak }}</small>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapsePemasaran"
                >
                  6. Informasi Pemasaran
                </button>
              </h2>
              <div
                id="collapsePemasaran"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <table class="table table-sm table-borderless detail-table">
                    <tbody>
                      <tr>
                        <td class="label-column">Saluran Pemasaran</td>
                        <td>
                          :
                          {{
                            selectedProfile.pemasaran?.saluran_pemasaran?.join(
                              ", "
                            )
                          }}
                        </td>
                      </tr>
                      <tr>
                        <td class="label-column">Wilayah Pemasaran</td>
                        <td>
                          : {{ selectedProfile.pemasaran?.wilayah_pemasaran }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div
              class="accordion-item"
              v-if="
                selectedProfile.permasalahan &&
                selectedProfile.permasalahan.length > 0
              "
            >
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapsePermasalahan"
                >
                  7. Permasalahan & Kebutuhan
                </button>
              </h2>
              <div
                id="collapsePermasalahan"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <div
                    v-for="(item, index) in selectedProfile.permasalahan"
                    :key="index"
                    class="mb-3"
                  >
                    <strong
                      >{{ index + 1 }}. Kendala: {{ item.kendala }}</strong
                    >
                    <ul class="list-unstyled ps-3 mb-0">
                      <li>
                        <small>Kebutuhan: {{ item.kebutuhan_bantuan }}</small>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseDokumen"
                >
                  8. Dokumen Pendukung
                </button>
              </h2>
              <div
                id="collapseDokumen"
                class="accordion-collapse collapse"
                data-bs-parent="#profileAccordion"
              >
                <div class="accordion-body">
                  <ul class="list-group">
                    <li
                      v-if="selectedProfile.url_dokumen_izin"
                      class="list-group-item d-flex justify-content-between align-items-center"
                    >
                      Dokumen Perizinan<a
                        :href="selectedProfile.url_dokumen_izin"
                        target="_blank"
                        class="btn btn-sm btn-outline-primary"
                        >Lihat</a
                      >
                    </li>
                    <li
                      v-if="selectedProfile.url_foto_lokasi"
                      class="list-group-item d-flex justify-content-between align-items-center"
                    >
                      Foto Lokasi Usaha<a
                        :href="selectedProfile.url_foto_lokasi"
                        target="_blank"
                        class="btn btn-sm btn-outline-primary"
                        >Lihat</a
                      >
                    </li>
                    <li
                      v-for="(url, index) in selectedProfile.url_foto_produk"
                      :key="index"
                      class="list-group-item d-flex justify-content-between align-items-center"
                    >
                      Foto Produk {{ index + 1
                      }}<a
                        :href="url"
                        target="_blank"
                        class="btn btn-sm btn-outline-primary"
                        >Lihat</a
                      >
                    </li>
                  </ul>
                  <p
                    v-if="
                      !selectedProfile.url_dokumen_izin &&
                      !selectedProfile.url_foto_lokasi &&
                      (!selectedProfile.url_foto_produk ||
                        selectedProfile.url_foto_produk.length === 0)
                    "
                    class="text-muted"
                  >
                    Tidak ada dokumen yang diunggah.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="closeModal">
            Tutup
          </button>
          <button
            v-if="selectedProfile.status === 'Menunggu Konfirmasi'"
            type="button"
            class="btn btn-success"
            @click="
              confirmProfile(selectedProfile.id);
              closeModal();
            "
          >
            Konfirmasi Profil
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import supabase from "@/supabaseClient";
import { ref, onMounted, computed } from "vue";
import { useToast } from "vue-toastification";
import Sidebar from "@/components/Sidebar.vue";

const toast = useToast();
const loading = ref(true);
const profiles = ref([]);
const showModal = ref(false);
const selectedProfile = ref(null);
const searchTerm = ref("");

const filteredProfiles = computed(() => {
  if (!searchTerm.value) {
    return profiles.value;
  }
  const lowerCaseSearch = searchTerm.value.toLowerCase();
  return profiles.value.filter((profile) => {
    const namaUsaha = profile.profil?.nama_usaha?.toLowerCase() || "";
    const namaPemilik = profile.profil?.nama_pemilik?.toLowerCase() || "";
    return (
      namaUsaha.includes(lowerCaseSearch) ||
      namaPemilik.includes(lowerCaseSearch)
    );
  });
});

const fetchData = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase
      .from("profil_ikm")
      .select("*")
      .order("created_at");
    if (error) throw error;
    profiles.value = data;
  } catch (error) {
    toast.error("Gagal memuat profil IKM.");
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

const getStatusBadge = (status) => {
  if (status === "Terkonfirmasi") return "bg-success";
  if (status === "Menunggu Konfirmasi") return "bg-warning text-dark";
  return "bg-secondary";
};

const confirmProfile = async (profileId) => {
  if (!confirm("Konfirmasi profil IKM ini?")) return;
  try {
    const { error } = await supabase
      .from("profil_ikm")
      .update({ status: "Terkonfirmasi" })
      .eq("id", profileId);
    if (error) throw error;
    toast.success("Profil berhasil dikonfirmasi!");
    await fetchData();
  } catch (error) {
    toast.error("Gagal mengkonfirmasi profil.");
    console.error(error);
  }
};

const cancelConfirmation = async (profileId) => {
  if (
    !confirm(
      "Batalkan konfirmasi profil ini? Status akan kembali menjadi 'Menunggu Konfirmasi'."
    )
  )
    return;
  try {
    const { error } = await supabase
      .from("profil_ikm")
      .update({ status: "Menunggu Konfirmasi" })
      .eq("id", profileId);
    if (error) throw error;
    toast.warning("Konfirmasi profil telah dibatalkan.");
    await fetchData();
  } catch (error) {
    toast.error("Gagal membatalkan konfirmasi.");
    console.error(error);
  }
};

const viewDetails = (profile) => {
  selectedProfile.value = profile;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedProfile.value = null;
};
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}
.main-content {
  background-color: #f4f7f6;
  overflow-y: auto;
}
.modal-backdrop {
  background-color: rgba(0, 0, 0, 0.5);
}
.table-hover tbody tr {
  cursor: pointer;
}
.accordion-button:not(.collapsed) {
  color: #fff;
  background-color: #198754;
}
.detail-table .label-column {
  width: 180px;
  font-weight: 600;
  color: #6c757d;
}
</style>
