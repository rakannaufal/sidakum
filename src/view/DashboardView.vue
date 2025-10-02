<template>
  <div class="dashboard-container container mt-5 mb-5">
    <h1 class="text-success mb-4 animate__animated animate__fadeInDown">
      Selamat Datang di SIP-IKM
    </h1>
    <p class="lead animate__animated animate__fadeIn">
      Sistem Informasi Pengelolaan Data Industri Kecil dan Menengah Dinas
      Perindustrian, Perdagangan, Koperasi dan UKM Provinsi Riau.
    </p>

    <div class="row mt-5 justify-content-center">
      <div
        class="col-lg-4 col-md-6 col-sm-10 mb-4 animate__animated animate__zoomIn"
      >
        <div class="card shadow-sm h-100 dashboard-card">
          <div
            class="card-body d-flex flex-column align-items-center justify-content-center"
          >
            <h5 class="card-title text-primary mb-3">
              <i class="bi bi-briefcase me-2"></i>Total IKM Terdaftar
            </h5>
            <p class="card-text fs-responsive-1 fw-bold text-primary">
              {{ totalIkms.toLocaleString() }}
            </p>
            <p class="card-text text-muted mt-auto fs-responsive-muted">
              Data terbaru hingga hari ini ({{ currentDateTime }}).
            </p>
          </div>
        </div>
      </div>
      <div
        class="col-lg-4 col-md-6 col-sm-10 mb-4 animate__animated animate__zoomIn animate__delay-1s"
      >
        <div class="card shadow-sm h-100 dashboard-card">
          <div
            class="card-body d-flex flex-column align-items-center justify-content-center"
          >
            <h5 class="card-title text-info mb-3">
              <i class="bi bi-box-seam me-2"></i>Jenis Produk Unggulan
            </h5>
            <p class="card-text fs-responsive-1 fw-bold text-info">
              {{ productCategories }}+
            </p>
            <p class="card-text text-muted mt-auto fs-responsive-muted">
              Kategori produk yang terdaftar.
            </p>
          </div>
        </div>
      </div>
      <div
        class="col-lg-4 col-md-6 col-sm-10 mb-4 animate__animated animate__zoomIn animate__delay-2s"
      >
        <div class="card shadow-sm h-100 dashboard-card">
          <div
            class="card-body d-flex flex-column align-items-center justify-content-center"
          >
            <h5 class="card-title text-warning mb-3">
              <i class="bi bi-graph-up me-2"></i>Tren Peningkatan UKM
            </h5>
            <p class="card-text fs-responsive-1 fw-bold text-warning">
              {{ trendIncrease }}%
            </p>
            <p class="card-text text-muted mt-auto fs-responsive-muted">
              Peningkatan dalam 3 bulan terakhir.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5 text-center animate__animated animate__fadeInUp">
      <h2 class="text-success mb-3 fs-responsive-2">
        Apa yang bisa Anda lakukan?
      </h2>
      <div class="d-grid gap-2 col-lg-4 col-md-6 col-sm-8 mx-auto">
        <button
          class="btn btn-success btn-lg shadow-sm animate__animated animate__pulse animate__infinite btn-responsive-lg"
          type="button"
        >
          Kelola Data IKM
        </button>
        <button
          class="btn btn-outline-success btn-lg shadow-sm btn-responsive-lg"
          type="button"
        >
          Lihat Laporan
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import "animate.css"; // Import Animate.css

export default {
  name: "DashboardContent",
  data() {
    return {
      totalIkms: 1250,
      productCategories: 50,
      trendIncrease: 10,
      currentDateTime: "",
    };
  },
  mounted() {
    this.updateDateTime();
    this.interval = setInterval(this.updateDateTime, 1000); // Update setiap detik
  },
  beforeUnmount() {
    clearInterval(this.interval); // Bersihkan interval saat komponen dihancurkan
  },
  methods: {
    updateDateTime() {
      const now = new Date();
      const options = {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      this.currentDateTime = now
        .toLocaleString("id-ID", options)
        .replace(",", "");
    },
  },
};
</script>

<style scoped>
.dashboard-container {
  padding: 40px 20px;
}
.card {
  border: none;
  border-radius: 15px;
  transition: all 0.3s ease;
  background: linear-gradient(145deg, #ffffff, #f0f0f0);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}
.card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}
.card-body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  padding: 2.5rem;
}
.card-title {
  font-weight: bold;
  font-size: 1.3rem; /* Base size for card titles */
  margin-bottom: 1rem;
}
/* Base size for large numbers */
.card-text.fs-responsive-1 {
  font-size: 3.5rem !important;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  line-height: 1;
}
/* Base size for muted text */
.card-text.fs-responsive-muted {
  font-size: 0.9rem;
}

/* Base size for H1 */
h1 {
  font-size: 2.5rem;
}
/* Base size for lead paragraph */
p.lead {
  font-size: 1.15rem;
}
/* Base size for H2 */
h2.fs-responsive-2 {
  font-size: 2rem;
}

/* Base size for large buttons */
.btn-responsive-lg {
  padding: 12px 30px;
  font-size: 1.2em;
  transition: all 0.3s ease;
}

/* Animate.css base styles */
.animate__animated {
  animation-duration: 1s; /* Default Animate.css duration for most animations */
}

/* Specific delays for sequential animations */
.animate__delay-1s {
  animation-delay: 1s;
}
.animate__delay-2s {
  animation-delay: 2s;
}

/* Infinite animation for pulse effect */
.animate__pulse {
  animation-duration: 2s; /* Adjust duration of pulse */
  animation-iteration-count: infinite; /* Make it loop indefinitely */
}

/* Media Queries for Responsiveness - Font Sizing */

/* Medium devices (tablets, 768px and up) */
@media (max-width: 991.98px) {
  h1 {
    font-size: 2.2rem;
  }
  p.lead {
    font-size: 1.05rem;
  }
  .card-title {
    font-size: 1.2rem;
  }
  .card-text.fs-responsive-1 {
    font-size: 2.8rem !important;
  }
  .card-text.fs-responsive-muted {
    font-size: 0.85rem;
  }
  h2.fs-responsive-2 {
    font-size: 1.8rem;
  }
  .btn-responsive-lg {
    padding: 10px 25px;
    font-size: 1.1em;
  }
}

/* Small devices (phones, 576px and up) */
@media (max-width: 767.98px) {
  .dashboard-container {
    padding: 20px 10px;
  }
  h1 {
    font-size: 2rem;
  }
  p.lead {
    font-size: 1rem;
  }
  .card-body {
    padding: 2rem;
  }
  .card-title {
    font-size: 1.1rem;
  }
  .card-text.fs-responsive-1 {
    font-size: 2.5rem !important;
  }
  .card-text.fs-responsive-muted {
    font-size: 0.8em;
  }
  h2.fs-responsive-2 {
    font-size: 1.6rem;
  }
  .btn-responsive-lg {
    padding: 10px 20px;
    font-size: 1em;
  }
}

/* Extra small devices (phones, less than 576px) */
@media (max-width: 575.98px) {
  .dashboard-container {
    padding: 15px 10px;
  }
  h1 {
    font-size: 1.6rem;
    margin-bottom: 0.8rem !important;
  }
  p.lead {
    font-size: 0.9rem;
    margin-bottom: 1.5rem !important;
  }
  .card-body {
    padding: 1.5rem;
  }
  .card-title {
    font-size: 0.95rem;
  }
  .card-text.fs-responsive-1 {
    font-size: 2rem !important;
  }
  .card-text.fs-responsive-muted {
    font-size: 0.75em;
  }
  h2.fs-responsive-2 {
    font-size: 1.3rem;
  }
  .btn-responsive-lg {
    padding: 8px 15px;
    font-size: 0.9em;
  }
}

/* Gaya untuk tombol */
.btn-success {
  background-color: #28a745;
  border-color: #28a745;
}
.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
  transform: translateY(-2px);
}
.btn-outline-success {
  border-color: #28a745;
  color: #28a745;
}
.btn-outline-success:hover {
  background-color: #28a745;
  color: #fff;
  transform: translateY(-2px);
}
</style>
