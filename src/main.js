// src/main.js

// ----------------------------------------------------------------
// BAGIAN 1: Impor Pustaka Inti Vue
// ----------------------------------------------------------------
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// ----------------------------------------------------------------
// BAGIAN 2: Impor Pustaka Pihak Ketiga & Stylesheet Global
// Urutan di sini penting untuk styling dan fungsionalitas
// ----------------------------------------------------------------

// Impor Bootstrap CSS. Sebaiknya di atas agar bisa ditimpa jika perlu.
import "bootstrap/dist/css/bootstrap.min.css";

// Impor Bootstrap Icons CSS untuk ikon-ikon seperti bi-person-circle.
import "bootstrap-icons/font/bootstrap-icons.css";

// Impor Vue-Toastification CSS.
import "vue-toastification/dist/index.css";

// Impor Animate.css jika Anda menggunakannya untuk animasi.
import "animate.css";

// **BARIS PALING KRUSIAL:**
// Impor JavaScript Bootstrap. Gunakan file 'bundle' karena sudah
// termasuk Popper.js yang dibutuhkan oleh Dropdown, Tooltip, dan Popover.
// Cukup satu baris ini saja untuk semua fungsionalitas JS Bootstrap.
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Impor Vue-Toastification untuk notifikasi.
import Toast from "vue-toastification";

// ----------------------------------------------------------------
// BAGIAN 3: Inisialisasi dan Konfigurasi Aplikasi Vue
// ----------------------------------------------------------------

// Buat instance aplikasi Vue dari komponen utama App.vue.
const app = createApp(App);

// Opsi konfigurasi untuk notifikasi (Toast).
const toastOptions = {
  position: "top-right",
  timeout: 5000,
  showCloseButtonOnHover: true,
  hideProgressBar: false,
  closeOnClick: true,
  newestOnTop: true,
  transition: "Vue-Toastification__fade",
  filterBeforeCreate: (toast, toasts) => {
    // Mencegah notifikasi duplikat muncul bersamaan.
    if (
      toasts.filter((t) => t.type === toast.type && t.content === toast.content)
        .length !== 0
    ) {
      return false;
    }
    return toast;
  },
};

// Daftarkan plugin ke aplikasi Vue.
// Gunakan Vue Router untuk navigasi halaman.
app.use(router);
// Gunakan Vue Toastification dengan opsi yang sudah dikonfigurasi.
app.use(Toast, toastOptions);

// "Pasang" atau "tampilkan" aplikasi Vue ke elemen HTML
// dengan id="app" di file index.html Anda.
app.mount("#app");
