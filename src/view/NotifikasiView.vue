<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="mb-0">Notifikasi Anda</h2>
          <button
            class="btn btn-sm btn-outline-primary"
            @click="markAllAsRead"
            :disabled="loading"
          >
            <i class="bi bi-check2-all me-2"></i>Tandai semua dibaca
          </button>
        </div>

        <div v-if="loading" class="text-center p-5">
          <div class="spinner-border text-success"></div>
          <p class="mt-2">Memuat notifikasi...</p>
        </div>

        <div v-else-if="notifications.length === 0" class="card shadow-sm">
          <div class="card-body text-center text-muted">
            Tidak ada notifikasi untuk ditampilkan.
          </div>
        </div>

        <div v-else class="list-group shadow-sm">
          <div
            v-for="notif in notifications"
            :key="notif.id"
            class="list-group-item list-group-item-action d-flex align-items-start"
            :class="{ 'unread-notification': !notif.sudah_dibaca }"
          >
            <div class="notif-icon-wrapper me-3">
              <i
                v-if="notif.tipe === 'balasan_pesan'"
                class="bi bi-chat-left-quote-fill text-primary"
              ></i>
              <i
                v-if="notif.tipe === 'pengumuman'"
                class="bi bi-megaphone-fill text-success"
              ></i>
            </div>

            <div class="w-100">
              <div class="d-flex w-100 justify-content-between">
                <h6 class="mb-1 d-flex align-items-center">
                  {{ notif.judul }}
                  <!-- [BARU] Badge untuk tipe pengumuman -->
                  <span
                    v-if="notif.tipe === 'pengumuman'"
                    class="badge rounded-pill ms-2"
                    :class="
                      notif.target_user_id ? 'bg-primary' : 'bg-info text-dark'
                    "
                  >
                    {{ notif.target_user_id ? "Pribadi" : "Umum" }}
                  </span>
                </h6>
                <small class="text-muted">{{
                  new Date(notif.tanggal).toLocaleDateString("id-ID")
                }}</small>
              </div>
              <p class="mb-1" style="white-space: pre-wrap">
                {{ notif.isi_lengkap }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";

const loading = ref(true);
const notifications = ref([]);
const toast = useToast();
const user = ref(null);

const fetchNotifications = async () => {
  if (!user.value) return;
  loading.value = true;
  try {
    const { data, error } = await supabase.rpc("get_semua_notifikasi", {
      id_pengguna_param: user.value.id,
    });
    if (error) throw error;
    notifications.value = data;
  } catch (error) {
    toast.error("Gagal memuat notifikasi.");
    console.error("Error fetching notifications:", error);
  } finally {
    loading.value = false;
  }
};

const markAllAsRead = async () => {
  if (!user.value) return;
  try {
    const { error } = await supabase.rpc("tandai_semua_notifikasi_dibaca", {
      id_pengguna_param: user.value.id,
    });
    if (error) throw error;
    toast.success("Semua notifikasi ditandai telah dibaca.");
    await fetchNotifications(); // Muat ulang data
  } catch (error) {
    toast.error("Gagal menandai notifikasi.");
    console.error("Error marking notifications as read:", error);
  }
};

onMounted(async () => {
  const {
    data: { user: currentUser },
  } = await supabase.auth.getUser();
  user.value = currentUser;
  if (user.value) {
    await fetchNotifications();
  } else {
    loading.value = false;
    toast.error("Anda harus login untuk melihat notifikasi.");
  }
});
</script>

<style scoped>
.unread-notification {
  background-color: #e8f5e9; /* Warna hijau muda untuk notif belum dibaca */
  border-left: 4px solid #28a745;
}
.notif-icon-wrapper {
  font-size: 1.5rem;
  padding-top: 0.25rem;
}
</style>
