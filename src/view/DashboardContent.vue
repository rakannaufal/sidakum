<template>
  <div class="dashboard-container bg-light">
    <div class="container py-5">
      <div v-if="user" class="mb-4">
        <h2 class="fw-bold">
          Selamat Datang,
          {{
            profile?.profil.nama_pemilik ||
            user.user_metadata.display_name ||
            user.email
          }}!
        </h2>
        <p class="text-muted">
          Kelola informasi usaha Anda dengan mudah melalui halaman ini.
        </p>
      </div>

      <div v-if="loading" class="text-center">
        <div class="spinner-border text-success" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-2">Memuat data Anda...</p>
      </div>

      <div v-else class="row g-4">
        <div class="col-lg-8">
          <div class="card h-100 shadow-sm">
            <div class="card-body p-4">
              <h4 class="card-title mb-4">Ringkasan Profil Usaha</h4>
              <div v-if="profile">
                <table class="table table-borderless profile-summary-table">
                  <tbody>
                    <tr>
                      <th scope="row" style="width: 30%">
                        <i class="bi bi-shop me-2"></i>Nama Usaha
                      </th>
                      <td>: {{ profile.profil.nama_usaha || "-" }}</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <i class="bi bi-person-badge me-2"></i>Nama Pemilik
                      </th>
                      <td>: {{ profile.profil.nama_pemilik || "-" }}</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <i class="bi bi-card-heading me-2"></i>Nomor Izin (NIB)
                      </th>
                      <td>: {{ profile.profil.nomor_izin || "-" }}</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <i class="bi bi-geo-alt-fill me-2"></i>Alamat
                      </th>
                      <td>
                        :
                        {{
                          `${profile.profil.alamat || ""}, ${
                            profile.profil.desa || ""
                          }, ${profile.profil.kecamatan || ""}`.replace(
                            /(^, )|(, $)/g,
                            ""
                          ) || "-"
                        }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-else class="text-center py-5">
                <i
                  class="bi bi-file-earmark-text-fill display-5 text-muted"
                ></i>
                <p class="text-muted mt-3">
                  Data profil usaha Anda akan tampil di sini setelah Anda
                  melengkapinya.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div
            class="card h-100 shadow-sm border-0"
            :class="`bg-${profileStatus.color}-soft`"
          >
            <div
              class="card-body p-4 text-center d-flex flex-column justify-content-center"
            >
              <i
                :class="`display-4 bi ${profileStatus.icon} text-${profileStatus.color} mb-3`"
              ></i>
              <h5 class="card-title">Status Profil</h5>
              <h3 class="fw-bold mb-3" :class="`text-${profileStatus.color}`">
                {{ profileStatus.text }}
              </h3>
              <p class="text-muted mb-4">{{ profileStatus.description }}</p>

              <router-link
                v-if="profileStatus.action === 'lengkapi'"
                to="/profil-ikm"
                class="btn mt-auto"
                :class="`btn-${profileStatus.color}`"
              >
                Lengkapi Profil Sekarang
              </router-link>

              <router-link
                v-if="profileStatus.action === 'edit'"
                to="/profil-ikm"
                class="btn mt-auto"
                :class="`btn-outline-${profileStatus.color}`"
              >
                <i class="bi bi-pencil-square me-1"></i> Edit Profil
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import supabase from "../supabaseClient";
import { onMounted, ref, computed } from "vue";

export default {
  name: "DashboardView",
  setup() {
    const user = ref(null);
    const profile = ref(null);
    const loading = ref(true);

    const fetchData = async () => {
      loading.value = true;
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();
        user.value = authUser;

        if (user.value) {
          const { data: profileData, error } = await supabase
            .from("profil_ikm")
            .select("*")
            .eq("user_id", user.value.id)
            .single();

          if (error && error.code !== "PGRST116") throw error;
          profile.value = profileData;
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        loading.value = false;
      }
    };

    onMounted(fetchData);

    // --- PERUBAHAN UTAMA ADA DI SINI ---
    const profileStatus = computed(() => {
      // Fase 1: Belum Lengkap
      if (!profile.value) {
        return {
          text: "Belum Lengkap",
          color: "warning",
          icon: "bi-exclamation-triangle-fill",
          description:
            "Data usaha Anda belum terisi. Silakan lengkapi profil untuk diproses oleh dinas.",
          action: "lengkapi", // Aksi untuk melengkapi
        };
      }

      // Cek status dari database
      switch (profile.value.status) {
        // Fase 2: Sedang Ditinjau
        case "Menunggu Konfirmasi":
          return {
            text: "Sedang Ditinjau",
            color: "info",
            icon: "bi-hourglass-split",
            description:
              "Data Anda telah diterima dan sedang dalam proses peninjauan oleh staf dinas.",
            action: "edit", // Aksi tetap edit
          };
        // Fase 3: Terkonfirmasi
        case "Terkonfirmasi":
          return {
            text: "Terkonfirmasi",
            color: "success",
            icon: "bi-patch-check-fill",
            description:
              "Selamat! Profil usaha Anda telah diverifikasi dan dikonfirmasi oleh dinas.",
            action: "edit", // Aksi tetap edit
          };
        // Status lain jika ada (misal: 'Perlu Perbaikan')
        default:
          return {
            text: "Perlu Perbaikan",
            color: "danger",
            icon: "bi-x-circle-fill",
            description:
              "Ada data yang perlu diperbaiki. Silakan edit profil Anda dan kirim ulang.",
            action: "edit",
          };
      }
    });

    return { user, profile, loading, profileStatus };
  },
};
</script>

<style scoped>
.dashboard-container {
  flex-grow: 1;
}
.profile-summary-table th {
  font-weight: 600;
  color: #555;
}
.profile-summary-table td {
  color: #333;
}
.bg-warning-soft {
  background-color: #fff8e1;
}
.bg-success-soft {
  background-color: #e8f5e9;
}
.bg-info-soft {
  background-color: #e3f2fd;
}
.bg-danger-soft {
  background-color: #fce4e4;
}
.card {
  border: none;
  transition: transform 0.2s ease-in-out;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
