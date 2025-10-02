<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm">
    <div class="container-fluid">
      <router-link
        class="navbar-brand d-flex align-items-center"
        to="/staff/dashboard"
      >
        <i class="bi bi-shield-check me-2"></i>
        <span class="navbar-brand-text">SI-DAKUM (Staff)</span>
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarStaffNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarStaffNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0"></ul>
        <ul class="navbar-nav">
          <li v-if="user" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle d-flex align-items-center"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
            >
              <i class="bi bi-person-circle me-2"></i>
              {{ user.email }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <a
                  class="dropdown-item text-danger"
                  href="#"
                  @click.prevent="handleLogout"
                >
                  <i class="bi bi-box-arrow-right me-2"></i>Logout
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import supabase from "@/supabaseClient";
import { useRouter } from "vue-router";
import { ref, onMounted } from "vue";

const router = useRouter();
const user = ref(null);

onMounted(async () => {
  const { data } = await supabase.auth.getUser();
  user.value = data.user;
});

const handleLogout = async () => {
  if (confirm("Apakah Anda yakin ingin logout?")) {
    await supabase.auth.signOut();
    router.push({ name: "WelcomePage" });
  }
};
</script>

<style scoped>
/* Anda bisa menyesuaikan style ini agar berbeda dari navbar user biasa */
.navbar-brand {
  font-weight: 700;
}
.nav-link.active {
  font-weight: 700;
  color: #fff !important;
}
.dropdown-menu-end {
  right: 0;
  left: auto;
}
.dropdown-item.text-danger {
  font-weight: 500;
}
</style>
