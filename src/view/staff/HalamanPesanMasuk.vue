<template>
  <div class="d-flex admin-layout">
    <Sidebar />
    <div class="main-content flex-grow-1 p-4">
      <h2 class="mb-4">Manajemen Pesan Masuk</h2>
      <div class="card shadow-sm">
        <div class="card-header">
          <h5 class="mb-0">Pesan Masuk Pengguna</h5>
        </div>
        <div class="card-body">
          <div v-if="loading" class="text-center p-5">
            <div class="spinner-border text-success"></div>
          </div>
          <div v-else class="table-responsive">
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Pengirim</th>
                  <th>Subjek</th>
                  <th>Status</th>
                  <th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="message in messages"
                  :key="message.id"
                  :class="{ 'fw-bold': !message.sudah_dibaca_staf }"
                >
                  <td>
                    <!-- [FIX] Menggunakan kolom 'dibuat_pada' -->
                    {{ new Date(message.dibuat_pada).toLocaleString("id-ID") }}
                  </td>
                  <td>
                    {{ message.nama }} <br /><small class="text-muted">{{
                      message.email
                    }}</small>
                  </td>
                  <td>{{ message.subjek }}</td>
                  <td>
                    <span
                      class="badge"
                      :class="
                        message.sudah_dibaca_staf
                          ? 'bg-secondary'
                          : 'bg-primary'
                      "
                    >
                      <!-- [FIX] Menggunakan kolom 'sudah_dibaca_staf' -->
                      {{ message.sudah_dibaca_staf ? "Sudah Dibaca" : "Baru" }}
                    </span>
                  </td>
                  <td class="text-center">
                    <button
                      v-if="!message.sudah_dibaca_staf"
                      class="btn btn-sm btn-success me-2"
                      @click="markMessageAsRead(message.id)"
                    >
                      Tandai Dibaca
                    </button>
                    <button
                      class="btn btn-sm btn-outline-primary me-2"
                      @click="viewMessage(message)"
                    >
                      Lihat Pesan
                    </button>
                    <button
                      class="btn btn-sm btn-outline-danger"
                      @click="deleteMessage(message.id)"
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

  <!-- Modal untuk melihat detail pesan -->
  <div v-if="showModal" class="modal-backdrop fade show"></div>
  <div
    v-if="showModal"
    class="modal fade show"
    tabindex="-1"
    style="display: block"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div v-if="selectedMessage" class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Detail Pesan</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>
        <div class="modal-body">
          <p>
            <strong>Tanggal:</strong>
            {{ new Date(selectedMessage.dibuat_pada).toLocaleString("id-ID") }}
          </p>
          <p>
            <strong>Pengirim:</strong> {{ selectedMessage.nama }} ({{
              selectedMessage.email
            }})
          </p>
          <p><strong>Subjek:</strong> {{ selectedMessage.subjek }}</p>
          <hr />
          <p>{{ selectedMessage.pesan }}</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="closeModal">
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import supabase from "@/supabaseClient";
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import Sidebar from "@/components/Sidebar.vue";

const toast = useToast();
const loading = ref(true);
const messages = ref([]);
const showModal = ref(false);
const selectedMessage = ref(null);

const fetchData = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase
      .from("pesan_pengguna")
      .select("*")
      // [FIX] Mengurutkan berdasarkan 'dibuat_pada'
      .order("dibuat_pada", { ascending: false });
    if (error) throw error;
    messages.value = data;
  } catch (error) {
    toast.error("Gagal memuat pesan masuk. Pastikan RLS sudah diatur.");
    console.error("Fetch Error:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

const markMessageAsRead = async (messageId) => {
  try {
    const { error } = await supabase
      .from("pesan_pengguna")
      // [FIX] Mengupdate kolom 'sudah_dibaca_staf'
      .update({ sudah_dibaca_staf: true })
      .eq("id", messageId);
    if (error) throw error;
    toast.info("Pesan ditandai sudah dibaca.");
    await fetchData();
  } catch (error) {
    toast.error("Gagal mengubah status pesan.");
    console.error("Update Error:", error);
  }
};

const deleteMessage = async (messageId) => {
  if (!confirm("Apakah Anda yakin ingin menghapus pesan ini secara permanen?"))
    return;
  try {
    const { error } = await supabase
      .from("pesan_pengguna")
      .delete()
      .eq("id", messageId);
    if (error) throw error;
    toast.success("Pesan berhasil dihapus.");
    await fetchData();
  } catch (error) {
    toast.error("Gagal menghapus pesan.");
    console.error("Delete Error:", error);
  }
};

const viewMessage = (message) => {
  selectedMessage.value = message;
  showModal.value = true;
  // [FIX] Cek status pada kolom 'sudah_dibaca_staf'
  if (!message.sudah_dibaca_staf) {
    markMessageAsRead(message.id);
  }
};

const closeModal = () => {
  showModal.value = false;
  selectedMessage.value = null;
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
</style>
