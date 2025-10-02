<template>
  <div class="d-flex admin-layout">
    <Sidebar />
    <div class="main-content flex-grow-1 p-4">
      <h2 class="mb-4">Dasbor Analitik SI-DAKUM</h2>

      <div v-if="loading" class="text-center p-5">
        <div
          class="spinner-border text-success"
          style="width: 3rem; height: 3rem"
        ></div>
        <p class="mt-2">Memuat data statistik...</p>
      </div>

      <div v-else>
        <div class="row">
          <div class="col-xl-4 col-md-6 mb-4">
            <div class="card border-left-primary shadow h-100 py-2">
              <div class="card-body">
                <div class="row no-gutters align-items-center">
                  <div class="col mr-2">
                    <div
                      class="text-xs font-weight-bold text-primary text-uppercase mb-1"
                    >
                      Total Pengguna
                    </div>
                    <div class="h5 mb-0 font-weight-bold text-gray-800">
                      {{ stats.totalUsers }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <i class="bi bi-people-fill fs-2 text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-4 col-md-6 mb-4">
            <div class="card border-left-success shadow h-100 py-2">
              <div class="card-body">
                <div class="row no-gutters align-items-center">
                  <div class="col mr-2">
                    <div
                      class="text-xs font-weight-bold text-success text-uppercase mb-1"
                    >
                      Total Profil IKM
                    </div>
                    <div class="h5 mb-0 font-weight-bold text-gray-800">
                      {{ stats.totalProfiles }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <i class="bi bi-briefcase-fill fs-2 text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-4 col-md-6 mb-4">
            <div class="card border-left-info shadow h-100 py-2">
              <div class="card-body">
                <div class="row no-gutters align-items-center">
                  <div class="col mr-2">
                    <div
                      class="text-xs font-weight-bold text-info text-uppercase mb-1"
                    >
                      Total Pesan Masuk
                    </div>
                    <div class="h5 mb-0 font-weight-bold text-gray-800">
                      {{ stats.totalMessages }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <i class="bi bi-chat-left-dots-fill fs-2 text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-xl-4 col-lg-6 mb-4">
            <div class="card shadow h-100">
              <div class="card-header py-3">
                <h6 class="m-0 font-weight-bold text-success">
                  Statistik Pengguna
                </h6>
              </div>
              <div class="card-body">
                <div class="chart-area" v-if="chartDataReady">
                  <Bar :data="userChartData" :options="chartOptions" />
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-4 col-lg-6 mb-4">
            <div class="card shadow h-100">
              <div class="card-header py-3">
                <h6 class="m-0 font-weight-bold text-success">
                  Status Profil IKM
                </h6>
              </div>
              <div class="card-body d-flex align-items-center">
                <div class="chart-pie w-100" v-if="chartDataReady">
                  <Doughnut :data="profileChartData" :options="chartOptions" />
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-4 col-lg-6 mb-4">
            <div class="card shadow h-100">
              <div class="card-header py-3">
                <h6 class="m-0 font-weight-bold text-success">
                  Status Pesan Masuk
                </h6>
              </div>
              <div class="card-body d-flex align-items-center">
                <div class="chart-pie w-100" v-if="chartDataReady">
                  <Doughnut :data="messageChartData" :options="chartOptions" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import supabase from "@/supabaseClient";
import { ref, onMounted, computed, reactive } from "vue";
import { useToast } from "vue-toastification";
import Sidebar from "@/components/Sidebar.vue";
import { Bar, Doughnut } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
} from "chart.js";
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement
);

const toast = useToast();
const loading = ref(true);
const chartDataReady = ref(false);

const stats = reactive({
  totalUsers: 0,
  confirmedUsers: 0,
  totalProfiles: 0,
  confirmedProfiles: 0,
  pendingProfiles: 0,
  noProfile: 0, // State untuk profil belum diinput
  totalMessages: 0,
  readMessages: 0,
  unreadMessages: 0,
});

const fetchSummaryData = async () => {
  loading.value = true;
  try {
    const [profileRes, messageRes, userRes] = await Promise.all([
      supabase.rpc("get_profile_status_counts"),
      supabase.rpc("get_message_status_counts"),
      supabase.rpc("get_user_counts"),
    ]);

    // Proses data profil
    if (profileRes.data) {
      stats.pendingProfiles =
        profileRes.data.find((s) => s.status === "Menunggu Konfirmasi")
          ?.count || 0;
      stats.confirmedProfiles =
        profileRes.data.find((s) => s.status === "Terkonfirmasi")?.count || 0;
      stats.noProfile =
        profileRes.data.find((s) => s.status === "Belum Input")?.count || 0;
      stats.totalProfiles = stats.pendingProfiles + stats.confirmedProfiles;
    }

    // Proses data pesan
    if (messageRes.data) {
      stats.readMessages =
        messageRes.data.find((s) => s.sudah_dibaca === true)?.count || 0;
      stats.unreadMessages =
        messageRes.data.find((s) => s.sudah_dibaca === false)?.count || 0;
      stats.totalMessages = stats.readMessages + stats.unreadMessages;
    }

    // Proses data pengguna
    if (userRes.data && userRes.data[0]) {
      stats.totalUsers = userRes.data[0].total || 0;
      stats.confirmedUsers = userRes.data[0].confirmed || 0;
    }

    chartDataReady.value = true;
  } catch (error) {
    toast.error("Gagal memuat data statistik.");
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchSummaryData);

const profileChartData = computed(() => ({
  labels: ["Terkonfirmasi", "Menunggu Konfirmasi", "Belum Input"],
  datasets: [
    {
      data: [stats.confirmedProfiles, stats.pendingProfiles, stats.noProfile],
      backgroundColor: ["#198754", "#ffc107", "#6c757d"],
    },
  ],
}));
const userChartData = computed(() => ({
  labels: ["Pengguna"],
  datasets: [
    {
      label: "Total Pengguna",
      data: [stats.totalUsers],
      backgroundColor: "#0d6efd",
    },
    {
      label: "Pengguna Terverifikasi",
      data: [stats.confirmedUsers],
      backgroundColor: "#198754",
    },
  ],
}));
const messageChartData = computed(() => ({
  labels: ["Belum Dibaca", "Sudah Dibaca"],
  datasets: [
    {
      data: [stats.unreadMessages, stats.readMessages],
      backgroundColor: ["#36b9cc", "#858796"],
    },
  ],
}));
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
};
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}
.main-content {
  background-color: #f4f7f6;
  overflow-y: auto;
}
.card {
  border: none;
}
.border-left-primary {
  border-left: 0.25rem solid #4e73df !important;
}
.border-left-success {
  border-left: 0.25rem solid #1cc88a !important;
}
.border-left-info {
  border-left: 0.25rem solid #36b9cc !important;
}
.text-xs {
  font-size: 0.7rem;
}
.text-gray-300 {
  color: #dddfeb !important;
}
.text-gray-800 {
  color: #5a5c69 !important;
}
.chart-area,
.chart-pie {
  position: relative;
  height: 320px;
  width: 100%;
}
</style>
