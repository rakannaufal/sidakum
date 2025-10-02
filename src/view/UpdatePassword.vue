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
      <h2 class="mb-3 text-primary">Atur Password Baru</h2>
      <p class="text-muted mb-4">Masukkan password baru Anda di bawah ini.</p>

      <form @submit.prevent="performUpdatePassword">
        <!-- [DIPERBARUI] Input password dengan ikon mata -->
        <div class="mb-3 position-relative">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="form-control"
            placeholder="Password Baru"
            v-model="password"
            required
          />
          <i
            @click="togglePasswordVisibility"
            :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"
            class="password-toggle-icon"
          ></i>
        </div>

        <!-- [DIPERBARUI] Input konfirmasi password dengan ikon mata -->
        <div class="mb-3 position-relative">
          <input
            :type="showConfirmPassword ? 'text' : 'password'"
            class="form-control"
            placeholder="Konfirmasi Password Baru"
            v-model="confirmPassword"
            required
          />
          <i
            @click="toggleConfirmPasswordVisibility"
            :class="showConfirmPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"
            class="password-toggle-icon"
          ></i>
        </div>
        <small
          v-if="passwordMismatch"
          class="text-danger d-block text-start mb-3"
        >
          Password tidak cocok.
        </small>

        <button
          type="submit"
          class="btn btn-primary w-100 mb-3"
          :disabled="isLoading"
        >
          {{ isLoading ? "Menyimpan..." : "Ubah Password" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";

const password = ref("");
const confirmPassword = ref("");
const isLoading = ref(false);
const toast = useToast();
const router = useRouter();
const showPassword = ref(false);
const showConfirmPassword = ref(false);

const passwordMismatch = computed(() => {
  return (
    password.value &&
    confirmPassword.value &&
    password.value !== confirmPassword.value
  );
});

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};

const performUpdatePassword = async () => {
  if (passwordMismatch.value) {
    return toast.error("Password dan konfirmasi password tidak cocok.");
  }
  if (password.value.length < 6) {
    return toast.error("Password minimal harus 6 karakter.");
  }

  isLoading.value = true;
  try {
    const { error } = await supabase.auth.updateUser({
      password: password.value,
    });
    if (error) throw error;

    toast.success(
      "Password Anda berhasil diperbarui! Silakan login dengan password baru Anda."
    );
    router.push({ name: "UsahaLogin" });
  } catch (error) {
    console.error("Error updating password:", error);
    toast.error(
      "Gagal memperbarui password. Tautan mungkin sudah kedaluwarsa."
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
  padding-right: 40px; /* Memberi ruang untuk ikon */
}

/* [BARU] Style untuk ikon mata */
.password-toggle-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #6c757d;
}
</style>
