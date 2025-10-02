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
      <h2 class="mb-4 text-success">Login Staff Dinas</h2>

      <form @submit.prevent="performLogin">
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            placeholder="Email Staff"
            v-model="email"
            required
          />
        </div>

        <!-- [DIPERBARUI] Input password dengan ikon mata -->
        <div class="mb-4 position-relative">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="form-control"
            placeholder="Password"
            v-model="password"
            required
          />
          <i
            @click="togglePasswordVisibility"
            :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"
            class="password-toggle-icon"
          ></i>
        </div>

        <button
          type="submit"
          class="btn btn-success w-100 mb-3"
          :disabled="isLoading"
        >
          {{ isLoading ? "Memproses..." : "Login" }}
        </button>

        <router-link to="/" class="btn btn-outline-secondary w-100">
          Kembali
        </router-link>

        <p v-if="loginError" class="text-danger mt-3">{{ loginError }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import supabase from "@/supabaseClient";

const router = useRouter();
const email = ref("");
const password = ref("");
const loginError = ref("");
const isLoading = ref(false);
const showPassword = ref(false);

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const performLogin = async () => {
  loginError.value = "";
  isLoading.value = true;
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });
    if (error) throw error;

    if (data.user.user_metadata.role === "staff") {
      router.push({ name: "StaffDashboard" });
    } else {
      await supabase.auth.signOut();
      throw new Error("Akses ditolak. Akun ini bukan akun staf.");
    }
  } catch (error) {
    console.error("Error login staf:", error.message);
    if (error.message.includes("Invalid login credentials")) {
      loginError.value = "Email atau password staf salah.";
    } else {
      loginError.value = error.message;
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Salin style dari kode lama Anda ke sini */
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
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 0;
}
.card {
  position: relative;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.95);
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

@media (max-width: 767.98px) {
  .login-container {
    padding: 15px;
  }
  .card {
    padding: 2rem;
  }
  .logo-dinas-login {
    width: 60px;
    height: 60px;
    margin-bottom: 1.5rem !important;
  }
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem !important;
  }
  .form-control {
    height: 45px;
    font-size: 1em;
  }
  .btn {
    padding: 10px 15px;
    font-size: 1em;
  }
  .text-danger.mt-3 {
    font-size: 0.9em;
  }
}
@media (max-width: 575.98px) {
  .login-container {
    padding: 10px;
  }
  .card {
    padding: 1.5rem;
  }
  .logo-dinas-login {
    width: 50px;
    height: 50px;
  }
  h2 {
    font-size: 1.6rem;
  }
  .form-control {
    height: 40px;
    font-size: 0.9em;
  }
  .btn {
    padding: 8px 12px;
    font-size: 0.9em;
  }
}
</style>
