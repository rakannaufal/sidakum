<template>
  <div class="contact-container">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          <div class="text-center mb-5">
            <h1 class="display-5 fw-bold">Hubungi Kami</h1>
            <p class="lead text-muted">
              Kami siap membantu. Silakan kirim pesan melalui formulir di bawah
              atau hubungi kami langsung.
            </p>
          </div>

          <div class="card shadow-sm">
            <div class="row g-0">
              <div class="col-lg-6 p-4">
                <h4 class="mb-4">Kirim Pesan</h4>
                <form @submit.prevent="sendMessage">
                  <div class="mb-3">
                    <label for="contactName" class="form-label"
                      >Nama Lengkap</label
                    >
                    <input
                      type="text"
                      class="form-control"
                      id="contactName"
                      v-model="contactForm.name"
                      required
                      :disabled="!!user"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="contactEmail" class="form-label"
                      >Alamat Email</label
                    >
                    <input
                      type="email"
                      class="form-control"
                      id="contactEmail"
                      v-model="contactForm.email"
                      required
                      :disabled="!!user"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="contactSubject" class="form-label"
                      >Subjek</label
                    >
                    <input
                      type="text"
                      class="form-control"
                      id="contactSubject"
                      v-model="contactForm.subject"
                      required
                    />
                  </div>
                  <div class="mb-3">
                    <label for="contactMessage" class="form-label"
                      >Pesan Anda</label
                    >
                    <textarea
                      class="form-control"
                      id="contactMessage"
                      rows="5"
                      v-model="contactForm.message"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    class="btn btn-success w-100"
                    :disabled="isSending"
                  >
                    <span
                      v-if="isSending"
                      class="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    {{ isSending ? "Mengirim..." : "Kirim Pesan" }}
                  </button>
                </form>
              </div>

              <div class="col-lg-6 bg-light p-4">
                <h4 class="mb-4">Informasi Kontak</h4>
                <div class="contact-info">
                  <div class="d-flex mb-3">
                    <i class="bi bi-geo-alt-fill fs-4 text-success me-3"></i>
                    <div>
                      <strong>Alamat Kantor:</strong><br />
                      Jl. Jend. Sudirman No. 45, Pekanbaru, Riau, Indonesia
                    </div>
                  </div>
                  <div class="d-flex mb-3">
                    <i class="bi bi-telephone-fill fs-4 text-success me-3"></i>
                    <div>
                      <strong>Telepon:</strong><br />
                      (0761) 123-456
                    </div>
                  </div>
                  <div class="d-flex mb-4">
                    <i class="bi bi-envelope-fill fs-4 text-success me-3"></i>
                    <div>
                      <strong>Email:</strong><br />
                      kontak@disperindag.riau.go.id
                    </div>
                  </div>
                </div>
                <div class="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d997.4139811121831!2d101.44566166924031!3d0.5169518168224944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5add435a4a267%3A0x1678af417ffa4cab!2sMenara%20Lancang%20Kuning!5e0!3m2!1sid!2sid!4v1754973955864!5m2!1sid!2sid"
                    width="100%"
                    height="250"
                    style="border: 0"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, ref, onMounted } from "vue";
import supabase from "@/supabaseClient";
import { useToast } from "vue-toastification";

export default {
  name: "ContactView",
  setup() {
    const toast = useToast();
    const isSending = ref(false);
    const user = ref(null); // State untuk menyimpan data pengguna yang login
    const contactForm = reactive({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    // Saat komponen dimuat, cek apakah ada pengguna yang login
    onMounted(async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        user.value = data.user;
        // Isi form otomatis jika pengguna sudah login
        contactForm.name = data.user.user_metadata.display_name || "";
        contactForm.email = data.user.email || "";
      }
    });

    const sendMessage = async () => {
      isSending.value = true;
      try {
        // Siapkan data dasar untuk dikirim
        const dataToInsert = {
          nama: contactForm.name,
          email: contactForm.email,
          subjek: contactForm.subject,
          pesan: contactForm.message,
        };

        // Jika ada pengguna yang login, tambahkan user_id mereka
        if (user.value) {
          dataToInsert.user_id = user.value.id;
        }

        const { error } = await supabase
          .from("pesan_pengguna")
          .insert(dataToInsert);

        if (error) throw error;

        toast.success(
          `Terima kasih, ${contactForm.name}. Pesan Anda telah terkirim!`
        );

        // Reset hanya field subjek dan pesan jika user login
        contactForm.subject = "";
        contactForm.message = "";
        // Jika tidak ada user login, reset semua
        if (!user.value) {
          contactForm.name = "";
          contactForm.email = "";
        }
      } catch (error) {
        console.error("Error mengirim pesan:", error);
        toast.error("Maaf, terjadi kesalahan saat mengirim pesan.");
      } finally {
        isSending.value = false;
      }
    };

    return {
      contactForm,
      sendMessage,
      isSending,
      user, // Kirim user ke template untuk menonaktifkan input
    };
  },
};
</script>

<style scoped>
/* Style Anda tidak perlu diubah */
.contact-container {
  background-color: #f8f9fa;
  flex-grow: 1;
}
.card {
  border: none;
  border-radius: 0.75rem;
  overflow: hidden;
}
.contact-info {
  font-size: 1rem;
}
.map-container {
  border-radius: 0.5rem;
  overflow: hidden;
  line-height: 0;
}
</style>
