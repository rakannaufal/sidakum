<!-- ======================================================= -->
<!-- FILE BARU: src/components/WhatsAppButton.vue            -->
<!-- ======================================================= -->
<template>
  <a
    :href="whatsappLink"
    target="_blank"
    class="whatsapp-float"
    aria-label="Hubungi kami di WhatsApp"
  >
    <div class="button-content">
      <span class="help-text">Butuh Bantuan?</span>
      <i class="bi bi-whatsapp"></i>
    </div>
  </a>
</template>

<script setup>
import { computed } from "vue";

// Ganti dengan nomor WhatsApp resmi Anda (gunakan format internasional tanpa '+' atau spasi)
const phoneNumber = "6281234567890";
const message = "Halo, saya ingin bertanya tentang SI-DAKUM.";

const whatsappLink = computed(() => {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
});
</script>

<style scoped>
.whatsapp-float {
  position: fixed;
  /* [DIUBAH] Lebar diatur otomatis */
  width: 60px;
  height: 60px;
  bottom: 40px;
  right: 40px;
  background-color: #25d366;
  color: #fff;
  border-radius: 50px;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
  z-index: 100;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden; /* Sembunyikan teks yang meluber */
  text-decoration: none;
}

.button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap; /* Pastikan teks tidak turun baris */
}

.whatsapp-float .help-text {
  /* Sembunyikan teks secara default */
  width: 0;
  opacity: 0;
  transition: width 0.2s ease-in-out, opacity 0.2s ease-in-out;
  font-size: 16px;
  font-weight: 500;
  margin-right: 0;
}

.whatsapp-float i {
  font-size: 30px;
  transition: transform 0.3s ease;
}

.whatsapp-float:hover {
  /* [DIUBAH] Lebar memanjang saat di-hover */
  width: 220px;
  border-radius: 30px;
  transform: translateY(-5px);
  box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.5);
}

.whatsapp-float:hover .help-text {
  /* Tampilkan teks saat di-hover */
  width: auto;
  opacity: 1;
  margin-right: 12px;
}
</style>
