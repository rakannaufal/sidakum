<!-- ======================================================= -->
<!-- FILE: src/components/Footer.vue (DIPERBARUI)            -->
<!-- ======================================================= -->
<template>
  <footer class="footer-container text-white py-3 mt-auto">
    <div class="container">
      <div class="row align-items-center">
        <!-- Kolom Copyright (Kiri di Desktop, Atas di Mobile) -->
        <div class="col-md-6 text-center text-md-start mb-2 mb-md-0">
          <p class="mb-0 copyright-text">
            &copy; {{ currentYear }} Dinas Perindustrian, Perdagangan, Koperasi
            dan UKM Provinsi Riau.
          </p>
        </div>
        <!-- Kolom Tautan (Kanan di Desktop, Bawah di Mobile) -->
        <div class="col-md-6 text-center text-md-end">
          <router-link to="/" class="footer-link mx-2">Home</router-link>
          <span class="text-muted d-none d-md-inline">|</span>
          <router-link to="/faq" class="footer-link mx-2">FAQ</router-link>
          <span class="text-muted d-none d-md-inline">|</span>
          <router-link to="/hubungi-kami" class="footer-link mx-2"
            >Hubungi Kami</router-link
          >
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
  data() {
    return {
      currentYear: new Date().getFullYear(),
    };
  },
};
</script>

<style scoped>
.footer-container {
  background-color: #212529; /* Warna gelap yang solid */
  border-top: 4px solid #28a745; /* Garis hijau di atas */
}

.copyright-text {
  font-size: 0.9em;
  color: #adb5bd;
}

.footer-link {
  color: #adb5bd;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease-in-out;
}

.footer-link:hover {
  color: #ffffff;
}

/* Pada layar kecil, buat link menjadi blok agar tidak terlalu rapat */
@media (max-width: 767.98px) {
  .footer-link {
    display: inline-block;
    margin-top: 5px;
    margin-bottom: 5px;
  }
}
</style>
