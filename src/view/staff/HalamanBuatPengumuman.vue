<template>
  <div class="d-flex admin-layout">
    <Sidebar />
    <div class="main-content flex-grow-1 p-4">
      <h2 class="mb-4">Manajemen Pengumuman</h2>
      <div class="card shadow-sm">
        <div
          class="card-header d-flex justify-content-between align-items-center"
        >
          <h5 class="mb-0">Daftar Pengumuman</h5>
          <button class="btn btn-success" @click="openAddModal">
            <i class="bi bi-plus-circle me-2"></i>Tambahkan Pengumuman
          </button>
        </div>
        <div class="card-body">
          <div v-if="loading" class="text-center p-5">
            <div class="spinner-border text-success"></div>
          </div>
          <div v-else class="table-responsive">
            <table class="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Target Pengguna</th>
                  <th>Tanggal Dibuat</th>
                  <th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="announcements.length === 0">
                  <td colspan="4" class="text-center text-muted">
                    Belum ada pengumuman.
                  </td>
                </tr>
                <tr
                  v-for="announcement in announcements"
                  :key="announcement.id"
                >
                  <td class="fw-bold">{{ announcement.judul }}</td>
                  <td>
                    <span
                      v-if="announcement.target_user_id"
                      class="badge bg-primary"
                      >{{ announcement.target_display_name || "Pribadi" }}</span
                    >
                    <span v-else class="badge bg-info text-dark"
                      >Semua Pengguna</span
                    >
                  </td>
                  <td>
                    {{
                      new Date(announcement.dibuat_pada).toLocaleString("id-ID")
                    }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-sm btn-outline-primary me-2"
                      @click="openViewModal(announcement)"
                    >
                      Lihat
                    </button>
                    <button
                      class="btn btn-sm btn-outline-danger"
                      @click="deleteAnnouncement(announcement.id)"
                    >
                      <i class="bi bi-trash"></i> Hapus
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

  <!-- Modal untuk Tambah/Edit Pengumuman -->
  <div class="modal fade" id="addAnnouncementModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Buat Pengumuman Baru</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
          ></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="kirimPengumuman">
            <div class="mb-3">
              <label class="form-label">Target Pengumuman</label>
              <select v-model="form.type" class="form-select">
                <option value="semua">Semua Pengguna</option>
                <option value="pribadi">Pribadi (Pengguna Spesifik)</option>
              </select>
            </div>

            <!-- [DIPERBARUI] Bagian pencarian dan pemilihan pengguna -->
            <div v-if="form.type === 'pribadi'" class="mb-3">
              <label for="userSearchInput" class="form-label"
                >Cari & Pilih Pengguna</label
              >
              <input
                type="text"
                v-model="userSearchTerm"
                id="userSearchInput"
                class="form-control mb-2"
                placeholder="Ketik untuk memfilter daftar..."
                autocomplete="off"
              />
              <select
                v-model="form.targetUserId"
                id="selectUser"
                class="form-select"
                required
              >
                <option :value="null" disabled>
                  -- Pilih seorang pengguna --
                </option>
                <option
                  v-for="user in filteredUsers"
                  :key="user.id"
                  :value="user.id"
                >
                  {{ user.display_name }}
                </option>
              </select>
            </div>

            <div class="mb-3">
              <label for="judul" class="form-label">Judul</label>
              <input
                type="text"
                v-model="form.judul"
                id="judul"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label for="isi" class="form-label">Isi Pengumuman</label>
              <textarea
                v-model="form.isi"
                id="isi"
                class="form-control"
                rows="6"
                required
              ></textarea>
            </div>
            <div class="modal-footer pb-0 px-0">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Batal
              </button>
              <button type="submit" class="btn btn-success">
                Kirim Pengumuman
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal untuk Lihat Detail -->
  <div class="modal fade" id="viewAnnouncementModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content" v-if="selectedAnnouncement">
        <div class="modal-header">
          <h5 class="modal-title">{{ selectedAnnouncement.judul }}</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
          ></button>
        </div>
        <div class="modal-body">
          <p style="white-space: pre-wrap">{{ selectedAnnouncement.isi }}</p>
          <hr />
          <small class="text-muted"
            >Dibuat pada:
            {{
              new Date(selectedAnnouncement.dibuat_pada).toLocaleString("id-ID")
            }}</small
          >
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";
import { Modal } from "bootstrap";
import Sidebar from "@/components/Sidebar.vue";

const loading = ref(true);
const announcements = ref([]);
const allUsers = ref([]);
const toast = useToast();
let addModal = null,
  viewModal = null;
const selectedAnnouncement = ref(null);

const form = reactive({
  type: "semua",
  judul: "",
  isi: "",
  targetUserId: null,
});
const userSearchTerm = ref(""); // [BARU] State untuk input pencarian

// [BARU] Computed property untuk memfilter daftar pengguna
const filteredUsers = computed(() => {
  if (!userSearchTerm.value) {
    return allUsers.value;
  }
  const lowerCaseSearch = userSearchTerm.value.toLowerCase();
  return allUsers.value.filter((user) =>
    user.display_name?.toLowerCase().includes(lowerCaseSearch)
  );
});

const fetchInitialData = async () => {
  loading.value = true;
  try {
    const [announcementsRes, usersRes] = await Promise.all([
      supabase.rpc("get_semua_pengumuman_admin"),
      supabase.rpc("get_semua_pelaku_usaha"),
    ]);
    if (announcementsRes.error) throw announcementsRes.error;
    if (usersRes.error) throw usersRes.error;
    announcements.value = announcementsRes.data;
    allUsers.value = usersRes.data;
  } catch (error) {
    toast.error("Gagal memuat data awal.");
  } finally {
    loading.value = false;
  }
};

const openAddModal = () => {
  Object.assign(form, {
    type: "semua",
    judul: "",
    isi: "",
    targetUserId: null,
  });
  userSearchTerm.value = ""; // Reset pencarian saat modal dibuka
  addModal.show();
};

const openViewModal = (announcement) => {
  selectedAnnouncement.value = announcement;
  viewModal.show();
};

const kirimPengumuman = async () => {
  if (form.type === "pribadi" && !form.targetUserId) {
    return toast.warning("Silakan pilih pengguna target.");
  }
  try {
    const { error } = await supabase.rpc("buat_pengumuman_sistem", {
      judul_pengumuman: form.judul,
      isi_pengumuman: form.isi,
      target_user_id: form.type === "pribadi" ? form.targetUserId : null,
    });
    if (error) throw error;
    toast.success("Pengumuman berhasil dikirim!");
    addModal.hide();
    await fetchInitialData();
  } catch (error) {
    toast.error("Gagal mengirim pengumuman.");
  }
};

const deleteAnnouncement = async (id) => {
  if (!confirm("Yakin ingin menghapus pengumuman ini?")) return;
  try {
    const { error } = await supabase.from("pengumuman").delete().eq("id", id);
    if (error) throw error;
    toast.success("Pengumuman berhasil dihapus.");
    await fetchInitialData();
  } catch (error) {
    toast.error("Gagal menghapus pengumuman.");
  }
};

onMounted(() => {
  fetchInitialData();
  addModal = new Modal(document.getElementById("addAnnouncementModal"));
  viewModal = new Modal(document.getElementById("viewAnnouncementModal"));
});
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}
.main-content {
  background-color: #f4f7f6;
  overflow-y: auto;
}
.table thead th {
  font-weight: 600;
}
</style>
