<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success py-3 shadow-sm">
    <div class="container-fluid">
      <router-link class="navbar-brand fw-bold" to="/dashboard"
        >SI-DAKUM</router-link
      >
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0 fw-bold">
          <li class="nav-item">
            <router-link class="nav-link" to="/dashboard" active-class="active"
              >Dashboard</router-link
            >
          </li>
          <template v-if="pengguna">
            <li class="nav-item">
              <router-link
                class="nav-link"
                to="/profil-ikm"
                active-class="active"
                >Profil Usaha</router-link
              >
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/faq" active-class="active"
                >FAQ</router-link
              >
            </li>
            <li class="nav-item">
              <router-link
                class="nav-link"
                to="/hubungi-kami"
                active-class="active"
                >Hubungi Kami</router-link
              >
            </li>
          </template>
        </ul>
        <div v-if="pengguna" class="d-flex align-items-center">
          <div class="notifikasi-wrapper" ref="dropdownRef">
            <button
              @click="toggleDropdown"
              class="btn btn-link text-white p-0 me-3 position-relative"
            >
              <i class="bi bi-bell-fill fs-5"></i>
              <span v-if="jumlahNotif > 0" class="notifikasi-dot"></span>
            </button>
            <div v-if="tampilkanDropdown" class="notifikasi-dropdown shadow-lg">
              <div class="dropdown-header">Notifikasi</div>
              <ul class="list-unstyled mb-0">
                <li
                  v-for="notif in daftarNotifikasi"
                  :key="notif.id"
                  class="notifikasi-item"
                >
                  <div class="notif-icon-wrapper">
                    <i
                      v-if="notif.tipe === 'balasan_pesan'"
                      class="bi bi-chat-left-quote-fill text-primary"
                    ></i>
                    <i
                      v-if="notif.tipe === 'pengumuman'"
                      class="bi bi-megaphone-fill text-success"
                    ></i>
                  </div>
                  <div class="notif-content">
                    <div class="notif-judul">{{ notif.judul }}</div>
                    <div class="notif-snippet">{{ notif.snippet }}</div>
                  </div>
                </li>
                <li
                  v-if="daftarNotifikasi.length === 0"
                  class="text-center text-muted p-3"
                >
                  Tidak ada notifikasi baru.
                </li>
              </ul>
              <div class="dropdown-footer">
                <router-link to="/notifikasi"
                  >Lihat Semua Notifikasi</router-link
                >
              </div>
            </div>
          </div>
          <span class="navbar-text me-3 d-flex align-items-center fw-bold"
            ><i class="bi bi-person-circle me-2"></i
            >{{ pengguna.user_metadata.display_name || pengguna.email }}</span
          >
          <a
            href="#"
            @click.prevent="handleLogout"
            class="btn btn-outline-light btn-sm d-flex align-items-center fw-bold"
            ><i class="bi bi-box-arrow-right me-2"></i>Logout</a
          >
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import supabase from "@/supabaseClient";

const router = useRouter();
const pengguna = ref(null);
const jumlahNotif = ref(0);
const daftarNotifikasi = ref([]);
const tampilkanDropdown = ref(false);
const dropdownRef = ref(null);

const toggleDropdown = () => {
  tampilkanDropdown.value = !tampilkanDropdown.value;
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    tampilkanDropdown.value = false;
  }
};

onMounted(async () => {
  const { data: userData } = await supabase.auth.getUser();
  pengguna.value = userData.user;
  if (pengguna.value) {
    const { data: count } = await supabase.rpc(
      "hitung_notifikasi_belum_dibaca",
      { id_pengguna_param: pengguna.value.id }
    );
    jumlahNotif.value = count || 0;
    if (jumlahNotif.value > 0) {
      const { data: notifData } = await supabase.rpc(
        "ambil_notifikasi_terbaru",
        { id_pengguna_param: pengguna.value.id }
      );
      daftarNotifikasi.value = notifData || [];
    }
  }
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

const handleLogout = async () => {
  if (confirm("Apakah Anda yakin ingin logout?")) {
    await supabase.auth.signOut();
    router.push({ name: "WelcomePage" });
  }
};
</script>

<style scoped>
.notifikasi-wrapper {
  position: relative;
}
.notifikasi-dot {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 8px;
  height: 8px;
  background-color: #dc3545;
  border-radius: 50%;
  border: 1px solid #fff;
}
.notifikasi-dropdown {
  position: absolute;
  top: 150%;
  right: 0;
  width: 350px;
  background-color: #fff;
  border-radius: 0.5rem;
  border: 1px solid #dee2e6;
  z-index: 1021;
  color: #212529;
  font-weight: 400;
}
.dropdown-header {
  padding: 0.75rem 1rem;
  font-weight: 600;
  border-bottom: 1px solid #e9ecef;
}
.notifikasi-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e9ecef;
  transition: background-color 0.2s ease;
}
.notifikasi-item:hover {
  background-color: #f8f9fa;
}
.notif-icon-wrapper {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
}
.notif-content {
  flex-grow: 1;
}
.notif-judul {
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.1rem;
}
.notif-snippet {
  font-size: 0.8rem;
  color: #6c757d;
}
.dropdown-footer {
  padding: 0.5rem 1rem;
  text-align: center;
  border-top: 1px solid #e9ecef;
}
.dropdown-footer a {
  text-decoration: none;
  font-weight: 500;
  color: #0d6efd;
}
</style>
