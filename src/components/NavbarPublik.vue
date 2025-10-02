<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success py-3 shadow-sm">
    <div class="container-fluid">
      <!-- Logo di Kiri -->
      <router-link class="navbar-brand fw-bold" to="/"> SI-DAKUM </router-link>

      <!-- Tombol Toggler untuk Mobile -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#publicNavbar"
        aria-controls="publicNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menu di Kanan -->
      <div class="collapse navbar-collapse" id="publicNavbar">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
          <li class="nav-item">
            <router-link to="/usaha-login" class="btn btn-outline-light me-2">
              Masuk
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/register" class="btn btn-light">
              Daftar
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Komponen ini tidak memerlukan script khusus
</script>

<style scoped>
.navbar-brand {
  font-size: 1.25rem;
}
.btn {
  font-weight: 500;
}
/* Mengatur jarak tombol di layar kecil */
@media (max-width: 991.98px) {
  .nav-item {
    width: 100%;
    margin-bottom: 0.5rem;
  }
  .nav-item .btn {
    width: 100%;
  }
}
</style>
