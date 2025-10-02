<template>
  <div id="app" class="d-flex flex-column min-vh-100">
    <template v-if="showLayout">
      <template v-if="userSession">
        <NavbarStaff v-if="isStaff" />
        <Navbar v-else />
      </template>
      <NavbarPublik v-else />
    </template>

    <main class="flex-grow-1">
      <router-view />
    </main>

    <WhatsAppButton />

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import supabase from "./supabaseClient";
import Navbar from "./components/Navbar.vue";
import NavbarStaff from "./components/NavbarStaff.vue";
import NavbarPublik from "./components/NavbarPublik.vue"; // 1. Impor komponen baru
import WhatsAppButton from "./components/WhatsAppButton.vue";
import Footer from "./components/Footer.vue";
import "bootstrap";

const userSession = ref(null);
const route = useRoute();

const showLayout = computed(() => {
  return !route.meta.hideLayout;
});

const isStaff = computed(() => {
  return userSession.value?.user?.user_metadata?.role === "staff";
});

onMounted(() => {
  supabase.auth.getSession().then(({ data }) => {
    userSession.value = data.session;
  });

  supabase.auth.onAuthStateChange((_, session) => {
    userSession.value = session;
  });
});
</script>

<style>
main {
  flex-grow: 1;
}
</style>
