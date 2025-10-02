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
      <h2 class="mb-4 text-primary">Daftar Akun Pelaku Usaha</h2>

      <form @submit.prevent="performSignUp">
        <div class="mb-3">
          <input
            type="text"
            class="form-control"
            placeholder="Nama Usaha"
            v-model="formData.namaUsaha"
            required
          />
        </div>
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            placeholder="Email"
            v-model="formData.email"
            required
          />
        </div>

        <!-- [DIPERBARUI] Input password dengan ikon mata -->
        <div class="mb-3 position-relative">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="form-control"
            placeholder="Password"
            v-model="formData.password"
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
            placeholder="Konfirmasi Password"
            v-model="formData.confirmPassword"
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
          class="text-danger d-block text-start mt-1 mb-2"
        >
          Password tidak cocok.
        </small>

        <div class="mb-3">
          <input
            type="text"
            class="form-control"
            placeholder="No Handphone (misal: 0812...)"
            v-model="formData.phone"
            required
          />
        </div>
        <button
          type="submit"
          class="btn btn-primary w-100 mb-3"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? "Mendaftar..." : "Daftar Akun" }}
        </button>
        <button
          type="button"
          class="btn btn-outline-secondary w-100"
          @click="backToLogin"
        >
          Kembali ke Login
        </button>
        <p v-if="registrationError" class="text-danger mt-3">
          {{ registrationError }}
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from "vue";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";
import supabase from "@/supabaseClient";

const toast = useToast();
const router = useRouter();
const formData = reactive({
  namaUsaha: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
});
const isSubmitting = ref(false);
const registrationError = ref("");
const showPassword = ref(false);
const showConfirmPassword = ref(false);

const passwordMismatch = computed(() => {
  return (
    formData.password !== formData.confirmPassword && formData.confirmPassword
  );
});

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};

const formatPhoneNumber = (phone) => {
  if (!phone) return "";
  let cleanPhone = phone.replace(/\D/g, "");
  if (cleanPhone.startsWith("0")) {
    cleanPhone = "62" + cleanPhone.substring(1);
  }
  return "+" + (cleanPhone.startsWith("62") ? cleanPhone : "62" + cleanPhone);
};

const performSignUp = async () => {
  if (passwordMismatch.value) {
    return toast.error("Password dan Konfirmasi Password tidak cocok.");
  }
  isSubmitting.value = true;
  registrationError.value = "";
  try {
    const { error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      phone: formatPhoneNumber(formData.phone),
      options: {
        data: {
          display_name: formData.namaUsaha,
          role: "pelaku_usaha",
        },
      },
    });
    if (error) throw error;
    toast.success(
      "Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi."
    );
    setTimeout(() => {
      router.push({ name: "UsahaLogin" });
    }, 2000);
  } catch (error) {
    let msg = "Terjadi kesalahan saat pendaftaran.";
    if (error.message.includes("User already registered")) {
      msg = "Email ini sudah terdaftar.";
    } else if (error.message.includes("Password should be at least")) {
      msg = "Password minimal harus 6 karakter.";
    }
    registrationError.value = msg;
    toast.error(msg);
  } finally {
    isSubmitting.value = false;
  }
};

const backToLogin = () => {
  router.push({ name: "UsahaLogin" });
};
</script>

<style scoped>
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
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
}
.logo-dinas-login {
  width: 80px;
  height: 80px;
  object-fit: contain;
}
.card .form-control {
  height: 48px;
  font-size: 1rem;
  padding-right: 40px; /* Memberi ruang untuk ikon */
}
.password-toggle-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #6c757d;
}
@media (max-width: 575.98px) {
  .card {
    padding: 1.5rem !important;
  }
  .logo-dinas-login {
    width: 60px;
    height: 60px;
  }
  h2 {
    font-size: 1.5rem;
  }
}
</style>
