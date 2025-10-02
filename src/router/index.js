import { createRouter, createWebHistory } from "vue-router";
import supabase from "@/supabaseClient";

// Impor semua komponen halaman Anda
import WelcomePage from "@/view/WelcomePage.vue";
import UsahaLogin from "@/view/UsahaLogin.vue";
import StaffLogin from "@/view/StaffLogin.vue";
import RegisterUsaha from "@/view/RegisterUsaha.vue";
import DashboardContent from "@/view/DashboardContent.vue";
import FormIKMView from "@/view/FormIKMView.vue";
import FAQView from "@/view/FAQView.vue";
import ContactView from "@/view/ContactView.vue";
import Notifikasi from "@/view/NotifikasiView.vue";
import LupaPassword from "@/view/LupaPassword.vue";
import UpdatePassword from "@/view/UpdatePassword.vue";

// Impor komponen halaman staf
import StaffDashboardView from "@/view/StaffDashboardView.vue";
import ProfileListView from "@/view/ProfileListView.vue";
import HalamanPesanMasuk from "@/view/staff/HalamanPesanMasuk.vue";
import HalamanBuatPengumuman from "@/view/staff/HalamanBuatPengumuman.vue";
import ManajemenPengguna from "@/view/staff/ManajemenPengguna.vue";

const routes = [
  // Rute Publik (Tanpa Navbar/Footer)
  {
    path: "/",
    name: "WelcomePage",
    component: WelcomePage,
    meta: { hideLayout: true },
  },
  {
    path: "/usaha-login",
    name: "UsahaLogin",
    component: UsahaLogin,
    meta: { hideLayout: true },
  },
  {
    path: "/staff-login",
    name: "StaffLogin",
    component: StaffLogin,
    meta: { hideLayout: true },
  },
  {
    path: "/register",
    name: "RegisterUsaha",
    component: RegisterUsaha,
    meta: { hideLayout: true },
  },
  {
    path: "/lupa-password",
    name: "LupaPassword",
    component: LupaPassword,
    meta: { hideLayout: true },
  },
  {
    path: "/update-password",
    name: "UpdatePassword",
    component: UpdatePassword,
    meta: { hideLayout: true },
  },

  // Rute Pengguna (Dengan Navbar/Footer)
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardContent,
    meta: { requiresAuth: true },
  },
  {
    path: "/profil-ikm",
    name: "FormIKMView",
    component: FormIKMView,
    meta: { requiresAuth: true },
  },
  {
    path: "/faq",
    name: "FAQ",
    component: FAQView,
    meta: { requiresAuth: false },
  },
  {
    path: "/hubungi-kami",
    name: "Contact",
    component: ContactView,
    meta: { requiresAuth: false },
  },
  {
    path: "/notifikasi",
    name: "Notifikasi",
    component: Notifikasi,
    meta: { requiresAuth: true },
  },

  // Rute Staf (Dengan Navbar/Footer)
  {
    path: "/staff/dashboard",
    name: "StaffDashboard",
    component: StaffDashboardView,
    meta: { requiresAuth: true, requiresRole: "staff" },
  },
  {
    path: "/staff/profiles",
    name: "StaffProfileList",
    component: ProfileListView,
    meta: { requiresAuth: true, requiresRole: "staff" },
  },
  {
    path: "/staff/pesan-masuk",
    name: "StaffPesanMasuk",
    component: HalamanPesanMasuk,
    meta: { requiresAuth: true, requiresRole: "staff" },
  },
  {
    path: "/staff/buat-pengumuman",
    name: "StaffBuatPengumuman",
    component: HalamanBuatPengumuman,
    meta: { requiresAuth: true, requiresRole: "staff" },
  },
  {
    path: "/staff/pengguna",
    name: "StaffManajemenPengguna",
    component: ManajemenPengguna,
    meta: { requiresAuth: true, requiresRole: "staff" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guard (sudah benar, tidak perlu diubah)
router.beforeEach(async (to, from, next) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const userRole = session?.user?.user_metadata?.role || null;
  const publicOnlyPages = [
    "WelcomePage",
    "UsahaLogin",
    "StaffLogin",
    "RegisterUsaha",
    "LupaPassword",
    "UpdatePassword",
  ];

  if (session && publicOnlyPages.includes(to.name)) {
    return next({
      name: userRole === "staff" ? "StaffDashboard" : "Dashboard",
    });
  }
  if (to.meta.requiresAuth && !session) {
    return next({ name: "UsahaLogin" });
  }
  if (to.meta.requiresRole && to.meta.requiresRole !== userRole) {
    return next({ name: "Dashboard" }); // Arahkan ke dasbor pengguna jika role tidak cocok
  }
  next();
});

export default router;
