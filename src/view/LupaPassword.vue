<template>
  <div
    class="login-container d-flex flex-column justify-content-center align-items-center min-vh-100"
  >
    <div class="login-container::before"></div>
    <div
      class="card p-5 shadow-lg text-center"
      style="max-width: 450px; width: 90%"
    >
      <img
        src="@/assets/image/logo-dinas.png"
        alt="Logo Dinas"
        class="mx-auto mb-4 logo-dinas-login"
      />
      <h2 class="mb-3 text-primary">Lupa Password</h2>
      <p class="text-muted mb-4">
        Masukkan alamat email Anda yang terdaftar. Kami akan mengirimkan tautan
        untuk mengatur ulang password Anda.
      </p>

      <form @submit.prevent="performReset">
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            placeholder="Email"
            v-model="email"
            required
          />
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 mb-3"
          :disabled="isLoading"
        >
          {{ isLoading ? "Mengirim..." : "Kirim Tautan Reset" }}
        </button>

        <router-link to="/usaha-login" class="btn btn-outline-secondary w-100">
          Kembali ke Login
        </router-link>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";

const email = ref("");
const isLoading = ref(false);
const toast = useToast();
const router = useRouter();

const performReset = async () => {
  if (!email.value) {
    return toast.error("Alamat email tidak boleh kosong.");
  }
  isLoading.value = true;
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email.value, {
      redirectTo: `${window.location.origin}/update-password`, // Halaman untuk update password setelah klik link
    });
    if (error) throw error;
    toast.success(
      `Tautan reset password telah dikirim ke ${email.value}. Silakan periksa kotak masuk Anda.`
    );
    setTimeout(() => {
      router.push({ name: "UsahaLogin" });
    }, 3000);
  } catch (error) {
    console.error("Error reset password:", error);
    toast.error(
      "Gagal mengirim tautan. Pastikan email yang Anda masukkan benar dan terdaftar."
    );
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Salin style dari halaman login Anda */
.login-container {
  background-image: url(@/assets/image/bg-melayu.png);
  background-size: cover;
  background-position: center;
  position: relative;
  padding: 20px;
}
.login-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 0;
}
.card {
  position: relative;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 15px;
  padding: 2.5rem;
}
.logo-dinas-login {
  width: 80px;
  height: 80px;
  object-fit: contain;
}
.card .form-control {
  height: 50px;
  font-size: 1.1em;
}
</style>
