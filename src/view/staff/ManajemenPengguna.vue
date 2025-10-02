<template>
  <div class="d-flex admin-layout">
    <Sidebar />
    <div class="main-content flex-grow-1 p-4">
      <h2 class="mb-4">Manajemen Pengguna</h2>
      <div class="card shadow-sm">
        <div
          class="card-header d-flex justify-content-between align-items-center"
        >
          <h5 class="mb-0">Daftar Pelaku Usaha</h5>
          <input
            type="text"
            v-model="searchTerm"
            class="form-control"
            placeholder="Cari nama usaha atau email..."
            style="width: 300px"
          />
        </div>
        <div class="card-body">
          <div v-if="loading" class="text-center p-5">
            <div class="spinner-border text-success"></div>
            <p class="mt-2">Memuat data pengguna...</p>
          </div>
          <div v-else class="table-responsive">
            <table class="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Nama Usaha</th>
                  <th>Email</th>
                  <th>Status Akun</th>
                  <th>Status Profil IKM</th>
                  <th>Tanggal Daftar</th>
                  <th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredUsers.length === 0">
                  <td colspan="6" class="text-center text-muted">
                    Tidak ada pengguna yang ditemukan.
                  </td>
                </tr>
                <tr v-for="user in filteredUsers" :key="user.id">
                  <td>{{ user.raw_user_meta_data?.display_name || "-" }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span
                      v-if="user.email_confirmed_at"
                      class="badge bg-success"
                      >Terkonfirmasi</span
                    >
                    <span v-else class="badge bg-warning text-dark"
                      >Menunggu Konfirmasi</span
                    >
                  </td>
                  <!-- [BARU] Kolom Status Profil IKM -->
                  <td>
                    <span
                      v-if="user.status_profil === 'Terkonfirmasi'"
                      class="badge bg-success"
                      >{{ user.status_profil }}</span
                    >
                    <span
                      v-else-if="user.status_profil === 'Menunggu Konfirmasi'"
                      class="badge bg-warning text-dark"
                      >{{ user.status_profil }}</span
                    >
                    <span
                      v-else-if="user.status_profil === 'Belum Input'"
                      class="badge bg-secondary"
                      >{{ user.status_profil }}</span
                    >
                  </td>
                  <td>
                    {{ new Date(user.created_at).toLocaleDateString("id-ID") }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-sm btn-outline-danger"
                      @click="handleDeleteUser(user.id)"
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
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";
import Sidebar from "@/components/Sidebar.vue"; // Pastikan path ini benar

const loading = ref(true);
const users = ref([]);
const searchTerm = ref("");
const toast = useToast();

const fetchUsers = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase.rpc("get_all_users");
    if (error) throw error;
    users.value = data;
  } catch (error) {
    toast.error("Gagal memuat data pengguna.");
    console.error("Fetch Users Error:", error);
  } finally {
    loading.value = false;
  }
};

const filteredUsers = computed(() => {
  if (!searchTerm.value) {
    return users.value;
  }
  const lowerCaseSearch = searchTerm.value.toLowerCase();
  return users.value.filter((user) => {
    const displayName =
      user.raw_user_meta_data?.display_name?.toLowerCase() || "";
    const email = user.email?.toLowerCase() || "";
    return (
      displayName.includes(lowerCaseSearch) || email.includes(lowerCaseSearch)
    );
  });
});

const handleDeleteUser = async (userId) => {
  if (
    !confirm(
      "Apakah Anda yakin ingin menghapus pengguna ini secara permanen? Semua data terkait akan ikut terhapus."
    )
  ) {
    return;
  }
  try {
    const { error } = await supabase.rpc("delete_user_by_id", {
      user_id_to_delete: userId,
    });
    if (error) throw error;
    toast.success("Pengguna berhasil dihapus.");
    await fetchUsers();
  } catch (error) {
    toast.error("Gagal menghapus pengguna.");
    console.error("Delete User Error:", error);
  }
};

onMounted(fetchUsers);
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
