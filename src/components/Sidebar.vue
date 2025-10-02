<template>
  <div class="sidebar bg-dark text-white p-3">
    <div class="sidebar-header d-flex align-items-center mb-4">
      <img
        src="@/assets/image/logo-dinas.png"
        alt="Logo"
        width="40"
        height="40"
        class="me-2"
      />
      <h5 class="mb-0">
        SI-DAKUM <br /><span class="fw-light fs-6">Pengelola</span>
      </h5>
    </div>
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
        <router-link
          to="/staff/dashboard"
          class="nav-link text-white"
          active-class="active"
        >
          <i class="bi bi-house-door-fill me-2"></i> Dashboard
        </router-link>
      </li>
      <li class="nav-item">
        <router-link
          to="/staff/pengguna"
          class="nav-link text-white"
          active-class="active"
        >
          <i class="bi bi-people-fill me-2"></i> Users
        </router-link>
      </li>
      <li class="nav-item">
        <router-link
          to="/staff/profiles"
          class="nav-link text-white"
          active-class="active"
        >
          <i class="bi bi-file-earmark-text-fill me-2"></i> Profil IKM
        </router-link>
      </li>

      <li class="nav-item">
        <router-link
          to="/staff/pesan-masuk"
          class="nav-link text-white"
          active-class="active"
        >
          <i class="bi bi-envelope-fill me-2"></i> Pesan Masuk
        </router-link>
      </li>

      <li class="nav-item">
        <router-link
          to="/staff/buat-pengumuman"
          class="nav-link text-white"
          active-class="active"
        >
          <i class="bi bi-megaphone-fill me-2"></i> Pengumuman
        </router-link>
      </li>
    </ul>
    <hr />

    <div class="logout-section">
      <a
        href="#"
        class="nav-link text-white logout-link"
        @click.prevent="handleLogout"
      >
        <i class="bi bi-box-arrow-left me-2"></i>
        <span>Logout</span>
      </a>
    </div>
  </div>
</template>

<script setup>
// TIDAK ADA PERUBAHAN DI SINI
import supabase from "@/supabaseClient";
import { useRouter } from "vue-router";

const router = useRouter();
const handleLogout = async () => {
  if (confirm("Apakah Anda yakin ingin logout?")) {
    await supabase.auth.signOut();
    router.push({ name: "StaffLogin" });
  }
};
</script>

<style scoped>
.sidebar {
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}
.sidebar .nav-link {
  font-size: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  margin-bottom: 0.25rem;
  transition: background-color 0.2s ease-in-out;
}
.sidebar .nav-link.active {
  background-color: #28a745;
}
.sidebar .nav-link:not(.active):hover {
  background-color: #495057;
}

/* --- PERUBAHAN DI SINI --- */
/* Tombol logout akan memiliki background merah secara default */
.sidebar .logout-link {
  background-color: #dc3545; /* Warna merah standar Bootstrap (danger) */
}

/* Saat di-hover, warnanya menjadi sedikit lebih gelap untuk memberi feedback */
.sidebar .logout-link:hover {
  background-color: #c82333;
}
</style>
