<template>
  <div class="container my-5">
    <h1 class="mb-4 text-center">Formulir Profil IKM/UKM</h1>

    <p class="text-center text-muted mb-5">
      Silakan lengkapi data usaha Anda. Data yang Anda isi akan diverifikasi
      oleh Dinas.
    </p>

    <div v-if="loading.initial" class="text-center my-5">
      <div
        class="spinner-border text-success"
        style="width: 3rem; height: 3rem"
        role="status"
      >
        <span class="visually-hidden">Loading...</span>
      </div>

      <p class="mt-3">Memuat data...</p>
    </div>

    <form @submit.prevent="handleSubmit" v-else>
      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">1. Profil IKM</h3>
        </div>

        <div class="card-body p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="namaUsaha" class="form-label"
                >Nama Usaha/Industri</label
              >

              <input
                type="text"
                class="form-control"
                id="namaUsaha"
                v-model="form.profil.nama_usaha"
                required
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="namaPemilik" class="form-label"
                >Nama Pemilik/Penanggung Jawab</label
              >

              <input
                type="text"
                class="form-control"
                id="namaPemilik"
                v-model="form.profil.nama_pemilik"
                required
              />
            </div>

            <div class="col-12 mb-3">
              <label for="alamatLengkap" class="form-label"
                >Detail Alamat (Jalan, Nomor, RT/RW)</label
              >

              <textarea
                class="form-control"
                id="alamatLengkap"
                rows="2"
                v-model="form.profil.alamat"
              ></textarea>
            </div>

            <div class="col-md-6 mb-3">
              <label for="provinsi" class="form-label">Provinsi</label>

              <select
                class="form-select"
                id="provinsi"
                v-model="selected.province"
                :disabled="loading.provinces"
              >
                <option :value="null">
                  {{ loading.provinces ? "Memuat..." : "Pilih Provinsi" }}
                </option>

                <option
                  v-for="prov in lists.provinces"
                  :key="prov.id"
                  :value="prov"
                >
                  {{ prov.name }}
                </option>
              </select>
            </div>

            <div class="col-md-6 mb-3">
              <label for="kota" class="form-label">Kota/Kabupaten</label>

              <select
                class="form-select"
                id="kota"
                v-model="selected.regency"
                :disabled="!selected.province || loading.regencies"
              >
                <option :value="null">
                  {{ loading.regencies ? "Memuat..." : "Pilih Kota/Kabupaten" }}
                </option>

                <option
                  v-for="kab in lists.regencies"
                  :key="kab.id"
                  :value="kab"
                >
                  {{ kab.name }}
                </option>
              </select>
            </div>

            <div class="col-md-6 mb-3">
              <label for="kecamatan" class="form-label">Kecamatan</label>

              <select
                class="form-select"
                id="kecamatan"
                v-model="selected.district"
                :disabled="!selected.regency || loading.districts"
              >
                <option :value="null">
                  {{ loading.districts ? "Memuat..." : "Pilih Kecamatan" }}
                </option>

                <option
                  v-for="kec in lists.districts"
                  :key="kec.id"
                  :value="kec"
                >
                  {{ kec.name }}
                </option>
              </select>
            </div>

            <div class="col-md-6 mb-3">
              <label for="desa" class="form-label">Desa/Kelurahan</label>

              <select
                class="form-select"
                id="desa"
                v-model="selected.village"
                :disabled="!selected.district || loading.villages"
              >
                <option :value="null">
                  {{ loading.villages ? "Memuat..." : "Pilih Desa/Kelurahan" }}
                </option>

                <option
                  v-for="desa in lists.villages"
                  :key="desa.id"
                  :value="desa"
                >
                  {{ desa.name }}
                </option>
              </select>
            </div>

            <div class="col-md-6 mb-3">
              <label for="noTelp" class="form-label"
                >Nomor Telepon Kontak</label
              >

              <input
                type="tel"
                class="form-control"
                id="noTelp"
                v-model="form.profil.telepon"
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="emailKontak" class="form-label">Email Kontak</label>

              <input
                type="email"
                class="form-control"
                id="emailKontak"
                v-model="form.profil.email"
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="nomorIzin" class="form-label"
                >Nomor Izin Usaha (NIB, SIUP, dll.)</label
              >

              <input
                type="text"
                class="form-control"
                id="nomorIzin"
                v-model="form.profil.nomor_izin"
              />
            </div>

            <div class="col-md-3 mb-3">
              <label for="tahunBerdiri" class="form-label">Tahun Berdiri</label>

              <input
                type="number"
                class="form-control"
                id="tahunBerdiri"
                v-model.number="form.profil.tahun_berdiri"
              />
            </div>

            <div class="col-md-3 mb-3">
              <label for="bentukHukum" class="form-label"
                >Bentuk Hukum Usaha</label
              >

              <select
                class="form-select"
                id="bentukHukum"
                v-model="form.profil.bentuk_hukum"
              >
                <option selected disabled value="">Pilih...</option>

                <option>Perorangan</option>

                <option>CV</option>

                <option>UD</option>

                <option>PT</option>

                <option>Koperasi</option>

                <option>Lainnya</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">2. Informasi Produk</h3>
        </div>

        <div class="card-body p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="jenisProduk" class="form-label"
                >Jenis Produk Dihasilkan</label
              >

              <input
                type="text"
                class="form-control"
                id="jenisProduk"
                v-model="form.produk.jenis_produk"
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="kategoriProduk" class="form-label"
                >Kategori Produk</label
              >

              <select
                class="form-select"
                id="kategoriProduk"
                v-model="form.produk.kategori_produk"
              >
                <option selected disabled value="">Pilih...</option>

                <option>Makanan</option>

                <option>Minuman</option>

                <option>Kerajinan</option>

                <option>Fashion</option>

                <option>Jasa</option>

                <option>Lainnya</option>
              </select>
            </div>

            <div class="col-12 mb-3">
              <label for="deskripsiProduk" class="form-label"
                >Deskripsi Singkat Produk</label
              >

              <textarea
                class="form-control"
                id="deskripsiProduk"
                rows="3"
                v-model="form.produk.deskripsi"
              ></textarea>
            </div>

            <div class="col-md-6 mb-3">
              <label for="kapasitasProduksi" class="form-label"
                >Kapasitas Produksi (per bulan)</label
              >

              <input
                type="text"
                class="form-control"
                id="kapasitasProduksi"
                v-model="form.produk.kapasitas_produksi"
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="hargaJual" class="form-label"
                >Harga Jual Rata-rata Produk</label
              >

              <div class="input-group">
                <span class="input-group-text">Rp</span>

                <input
                  type="number"
                  class="form-control"
                  id="hargaJual"
                  v-model.number="form.produk.harga_jual"
                />
              </div>
            </div>

            <div class="col-12 mb-3">
              <label class="form-label"
                >Sertifikasi Produk (bisa pilih lebih dari satu)</label
              >
              <div class="d-flex flex-wrap">
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Halal"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">Halal</label>
                </div>
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="SNI"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">SNI</label>
                </div>
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="BPOM"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">BPOM</label>
                </div>
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="SIUP"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">SIUP</label>
                </div>
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Hak Merek"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">Hak Merek</label>
                </div>
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="SIHS"
                    v-model="form.produk.sertifikasi"
                  />
                  <label class="form-check-label">SIHS</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">3. Data Keuangan (Opsional)</h3>
        </div>

        <div class="card-body p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="omzetTahunan" class="form-label">Omzet Tahunan</label>

              <div class="input-group">
                <span class="input-group-text">Rp</span>

                <input
                  type="number"
                  class="form-control"
                  id="omzetTahunan"
                  v-model.number="form.keuangan.omzet_tahunan"
                />
              </div>
            </div>

            <div class="col-md-6 mb-3">
              <label for="jumlahAset" class="form-label">Jumlah Aset</label>

              <div class="input-group">
                <span class="input-group-text">Rp</span>

                <input
                  type="number"
                  class="form-control"
                  id="jumlahAset"
                  v-model.number="form.keuangan.jumlah_aset"
                />
              </div>
            </div>

            <div class="col-12 mb-3">
              <label for="kebutuhanModal" class="form-label"
                >Kebutuhan Modal/Pinjaman</label
              >

              <input
                type="text"
                class="form-control"
                id="kebutuhanModal"
                v-model="form.keuangan.kebutuhan_modal"
                placeholder="Contoh: Modal kerja, Pembelian mesin, dll."
              />
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">4. Data Tenaga Kerja</h3>
        </div>

        <div class="card-body p-4">
          <div class="mb-3">
            <label class="form-label d-block"
              >Apakah memiliki tenaga kerja (selain pemilik)?</label
            >

            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="hasEmployeesOptions"
                id="hasEmployeesYes"
                value="ya"
                v-model="hasEmployees"
              />

              <label class="form-check-label" for="hasEmployeesYes"
                >Ya, Ada</label
              >
            </div>

            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="hasEmployeesOptions"
                id="hasEmployeesNo"
                value="tidak"
                v-model="hasEmployees"
              />

              <label class="form-check-label" for="hasEmployeesNo"
                >Tidak Ada</label
              >
            </div>
          </div>

          <div v-if="hasEmployees === 'ya'" class="row mt-3">
            <div class="col-md-6 mb-3">
              <label for="jumlahLaki" class="form-label"
                >Jumlah Tenaga Kerja Laki-laki</label
              >

              <input
                type="number"
                class="form-control"
                id="jumlahLaki"
                v-model.number="form.tenaga_kerja.jumlah_laki"
              />
            </div>

            <div class="col-md-6 mb-3">
              <label for="jumlahPerempuan" class="form-label"
                >Jumlah Tenaga Kerja Perempuan</label
              >

              <input
                type="number"
                class="form-control"
                id="jumlahPerempuan"
                v-model.number="form.tenaga_kerja.jumlah_perempuan"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div
          class="card-header bg-success text-white d-flex justify-content-between align-items-center"
        >
          <h3 class="mb-0">5. Riwayat Pembinaan / Pelatihan</h3>

          <button
            type="button"
            class="btn btn-sm btn-light"
            @click="addPelatihan"
          >
            <i class="bi bi-plus-circle me-1"></i>Tambah Riwayat
          </button>
        </div>

        <div class="card-body p-4">
          <p
            v-if="
              !form.riwayat_pelatihan || form.riwayat_pelatihan.length === 0
            "
            class="text-muted"
          >
            Belum ada data pelatihan yang ditambahkan.
          </p>

          <div
            v-for="(pelatihan, index) in form.riwayat_pelatihan"
            :key="index"
            class="border p-3 mb-3 rounded position-relative bg-light"
          >
            <button
              type="button"
              class="btn-close position-absolute top-0 end-0 p-2"
              aria-label="Close"
              @click="removePelatihan(index)"
            ></button>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Jenis Pelatihan</label
                ><input
                  type="text"
                  class="form-control"
                  v-model="pelatihan.jenis"
                />
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label">Lembaga Penyelenggara</label
                ><input
                  type="text"
                  class="form-control"
                  v-model="pelatihan.penyelenggara"
                />
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label">Tanggal Pelatihan</label
                ><input
                  type="date"
                  class="form-control"
                  v-model="pelatihan.tanggal"
                />
              </div>

              <div class="col-md-12 mb-3">
                <label class="form-label">Dampak Pelatihan</label
                ><textarea
                  class="form-control"
                  rows="2"
                  v-model="pelatihan.dampak"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">6. Informasi Pemasaran</h3>
        </div>

        <div class="card-body p-4">
          <div class="row">
            <div class="col-12 mb-3">
              <label class="form-label">Saluran Pemasaran yang Digunakan</label>

              <div class="d-flex flex-wrap">
                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Offline"
                    v-model="form.pemasaran.saluran_pemasaran"
                  /><label class="form-check-label">Offline (Toko Fisik)</label>
                </div>

                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Online"
                    v-model="form.pemasaran.saluran_pemasaran"
                  /><label class="form-check-label"
                    >Online (Medsos, Website)</label
                  >
                </div>

                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Pameran"
                    v-model="form.pemasaran.saluran_pemasaran"
                  /><label class="form-check-label">Pameran</label>
                </div>

                <div class="form-check me-3 mb-2">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value="Marketplace"
                    v-model="form.pemasaran.saluran_pemasaran"
                  /><label class="form-check-label">Marketplace Digital</label>
                </div>
              </div>
            </div>

            <div class="col-12 mb-3">
              <label for="wilayahPemasaran" class="form-label"
                >Wilayah Pemasaran</label
              >

              <input
                type="text"
                class="form-control"
                id="wilayahPemasaran"
                v-model="form.pemasaran.wilayah_pemasaran"
                placeholder="Contoh: Lokal Pekanbaru, Provinsi Riau, Nasional"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div
          class="card-header bg-success text-white d-flex justify-content-between align-items-center"
        >
          <h3 class="mb-0">7. Permasalahan dan Kebutuhan (Opsional)</h3>

          <button
            type="button"
            class="btn btn-sm btn-light"
            @click="addPermasalahan"
          >
            <i class="bi bi-plus-circle me-1"></i>Tambah Permasalahan
          </button>
        </div>

        <div class="card-body p-4">
          <p
            v-if="!form.permasalahan || form.permasalahan.length === 0"
            class="text-muted"
          >
            Belum ada data permasalahan yang ditambahkan.
          </p>

          <div
            v-for="(item, index) in form.permasalahan"
            :key="index"
            class="border p-3 mb-3 rounded position-relative bg-light"
          >
            <button
              type="button"
              class="btn-close position-absolute top-0 end-0 p-2"
              aria-label="Close"
              @click="removePermasalahan(index)"
            ></button>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Jenis Kendala</label>

                <select class="form-select" v-model="item.kendala">
                  <option value="" disabled>Pilih Jenis Kendala...</option>

                  <option>Pemasaran</option>

                  <option>Modal</option>

                  <option>SDM</option>

                  <option>Bahan Baku</option>

                  <option>Perizinan</option>

                  <option>Lainnya</option>
                </select>
              </div>

              <div class="col-md-12 mb-3">
                <label class="form-label"
                  >Deskripsi Kebutuhan Bantuan/Fasilitasi</label
                >

                <textarea
                  class="form-control"
                  rows="2"
                  v-model="item.kebutuhan_bantuan"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">8. Dokumen Pendukung</h3>
        </div>
        <div class="card-body p-4">
          <div class="mb-3">
            <div class="d-flex align-items-center mb-1">
              <label for="dokumenIzin" class="form-label mb-0"
                >Scan Dokumen Perizinan</label
              >
              <i
                class="bi bi-info-circle-fill text-primary ms-2"
                style="cursor: pointer"
                tabindex="0"
                role="button"
                data-bs-toggle="popover"
                data-bs-trigger="focus"
                title="Informasi Penting"
                data-bs-content="Harap unggah semua surat perizinan untuk sertifikasi produk yang telah Anda centang pada informasi produk."
              ></i>
            </div>
            <input
              class="form-control"
              type="file"
              id="dokumenIzin"
              @change="handleFileSelect($event, 'dokumenIzin')"
            />
            <div
              v-if="form.url_dokumen_izin"
              class="alert alert-light py-2 px-3 mt-2 d-flex justify-content-between align-items-center"
            >
              <small class="text-muted fst-italic text-truncate me-2"
                >File tersimpan:
                {{ getOriginalFileName(form.url_dokumen_izin) }}</small
              >
              <a
                :href="form.url_dokumen_izin"
                target="_blank"
                class="btn btn-sm btn-outline-success flex-shrink-0"
                >Lihat File</a
              >
            </div>
          </div>
          <div class="mb-3">
            <label for="fotoProduk" class="form-label"
              >Foto Produk (Maksimal 4 foto)</label
            >
            <input
              class="form-control"
              type="file"
              id="fotoProduk"
              multiple
              @change="handleFileSelect($event, 'fotoProduk')"
            />
            <div
              v-if="form.url_foto_produk && form.url_foto_produk.length > 0"
              class="mt-2"
            >
              <div
                v-for="(url, index) in form.url_foto_produk"
                :key="index"
                class="alert alert-light py-2 px-3 mt-2 d-flex justify-content-between align-items-center"
              >
                <small class="text-muted fst-italic text-truncate me-2"
                  >File tersimpan: {{ getOriginalFileName(url) }}</small
                >
                <a
                  :href="url"
                  target="_blank"
                  class="btn btn-sm btn-outline-success flex-shrink-0"
                  >Lihat Foto</a
                >
              </div>
            </div>
          </div>
          <div class="mb-3">
            <label for="fotoProduksi" class="form-label"
              >Foto Proses Produksi</label
            >
            <input
              class="form-control"
              type="file"
              id="fotoProduksi"
              @change="handleFileSelect($event, 'fotoProduksi')"
            />
            <div
              v-if="form.url_foto_produksi"
              class="alert alert-light py-2 px-3 mt-2 d-flex justify-content-between align-items-center"
            >
              <small class="text-muted fst-italic text-truncate me-2"
                >File tersimpan:
                {{ getOriginalFileName(form.url_foto_produksi) }}</small
              >
              <a
                :href="form.url_foto_produksi"
                target="_blank"
                class="btn btn-sm btn-outline-success flex-shrink-0"
                >Lihat Foto</a
              >
            </div>
          </div>
          <div class="mb-3">
            <label for="fotoLokasi" class="form-label">Foto Lokasi Usaha</label>
            <input
              class="form-control"
              type="file"
              id="fotoLokasi"
              @change="handleFileSelect($event, 'fotoLokasi')"
            />
            <div
              v-if="form.url_foto_lokasi"
              class="alert alert-light py-2 px-3 mt-2 d-flex justify-content-between align-items-center"
            >
              <small class="text-muted fst-italic text-truncate me-2"
                >File tersimpan:
                {{ getOriginalFileName(form.url_foto_lokasi) }}</small
              >
              <a
                :href="form.url_foto_lokasi"
                target="_blank"
                class="btn btn-sm btn-outline-success flex-shrink-0"
                >Lihat Foto</a
              >
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-4">
        <router-link to="/dashboard" class="btn btn-secondary me-3"
          >Batal</router-link
        >

        <button type="submit" class="btn btn-primary" :disabled="isSaving">
          {{ isSaving ? "Menyimpan..." : "Simpan Data Usaha" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import supabase from "../supabaseClient";

import { reactive, ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { Popover } from "bootstrap";
import { useRouter } from "vue-router";

export default {
  name: "FormIKMView",

  setup() {
    const router = useRouter();

    const isSaving = ref(false);
    let popoverList = [];

    const loading = reactive({
      initial: true,

      provinces: false,

      regencies: false,

      districts: false,

      villages: false,
    });

    const user = ref(null);

    const form = reactive({
      profil: {
        nama_usaha: "",

        nama_pemilik: "",

        alamat: "",

        provinsi: "",

        kota: "",

        kecamatan: "",

        desa: "",

        telepon: "",

        email: "",

        nomor_izin: "",

        tahun_berdiri: null,

        bentuk_hukum: "",
      },

      produk: {
        jenis_produk: "",

        kategori_produk: "",

        kapasitas_produksi: "",

        sertifikasi: [],

        harga_jual: null,

        deskripsi: "",
      },

      keuangan: { omzet_tahunan: null, jumlah_aset: null, kebutuhan_modal: "" },

      tenaga_kerja: { jumlah_laki: null, jumlah_perempuan: null },

      riwayat_pelatihan: [],

      pemasaran: { saluran_pemasaran: [], wilayah_pemasaran: "" },

      permasalahan: [],

      url_dokumen_izin: null,

      url_foto_produk: [],

      url_foto_lokasi: null,

      url_foto_produksi: null,
    });

    const hasEmployees = ref("tidak");

    const fileRefs = reactive({
      dokumenIzin: null,

      fotoProduk: null,

      fotoLokasi: null,

      fotoProduksi: null,
    });
    const lists = reactive({
      provinces: [],

      regencies: [],

      districts: [],

      villages: [],
    });

    const selected = reactive({
      province: null,

      regency: null,

      district: null,

      village: null,
    });

    const slugify = (text) => {
      if (!text) return "";

      return text

        .toString()

        .toLowerCase()

        .replace(/\s+/g, "-")

        .replace(/[^\w\-]+/g, "")

        .replace(/\-\-+/g, "-")

        .replace(/^-+/, "")

        .replace(/-+$/, "");
    };

    const getOriginalFileName = (url) => {
      if (!url) return "";

      try {
        const path = new URL(url).pathname;

        const fileNameWithTimestamp = path.split("/").pop();

        const decodedFileName = decodeURIComponent(fileNameWithTimestamp);

        const underscoreIndex = decodedFileName.indexOf("_");

        return underscoreIndex > -1
          ? decodedFileName.substring(underscoreIndex + 1)
          : decodedFileName;
      } catch (e) {
        return "Nama file tidak tersedia";
      }
    };

    const fetchApi = async (url) => {
      const response = await fetch(url);

      if (!response.ok) throw new Error("Gagal mengambil data wilayah");

      return await response.json();
    };

    const populateExistingAddress = async () => {
      if (form.profil.provinsi && lists.provinces.length > 0) {
        const provinceObj = lists.provinces.find(
          (p) => p.name === form.profil.provinsi
        );

        if (!provinceObj) return;

        selected.province = provinceObj;

        loading.regencies = true;

        try {
          lists.regencies = await fetchApi(
            `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provinceObj.id}.json`
          );
        } finally {
          loading.regencies = false;
        }
      } else {
        return;
      }

      if (form.profil.kota && lists.regencies.length > 0) {
        const regencyObj = lists.regencies.find(
          (r) => r.name === form.profil.kota
        );

        if (!regencyObj) return;

        selected.regency = regencyObj;

        loading.districts = true;

        try {
          lists.districts = await fetchApi(
            `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${regencyObj.id}.json`
          );
        } finally {
          loading.districts = false;
        }
      } else {
        return;
      }

      if (form.profil.kecamatan && lists.districts.length > 0) {
        const districtObj = lists.districts.find(
          (d) => d.name === form.profil.kecamatan
        );

        if (!districtObj) return;

        selected.district = districtObj;

        loading.villages = true;

        try {
          lists.villages = await fetchApi(
            `https://www.emsifa.com/api-wilayah-indonesia/api/villages/${districtObj.id}.json`
          );
        } finally {
          loading.villages = false;
        }
      } else {
        return;
      }

      if (form.profil.desa && lists.villages.length > 0) {
        const villageObj = lists.villages.find(
          (v) => v.name === form.profil.desa
        );

        if (villageObj) selected.village = villageObj;
      }
    };

    onMounted(async () => {
      loading.initial = true;

      loading.provinces = true;

      try {
        lists.provinces = await fetchApi(
          "https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json"
        );
      } catch (error) {
        console.error("Gagal memuat provinsi:", error);
      } finally {
        loading.provinces = false;
      }

      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (authUser) {
        user.value = authUser;

        const { data: existingProfile } = await supabase

          .from("profil_ikm")

          .select("*")

          .eq("user_id", authUser.id)

          .single();

        if (existingProfile) {
          existingProfile.profil = existingProfile.profil || {};

          existingProfile.produk = existingProfile.produk || {
            sertifikasi: [],
          };

          existingProfile.keuangan = existingProfile.keuangan || {};

          existingProfile.tenaga_kerja = existingProfile.tenaga_kerja || {};

          existingProfile.pemasaran = existingProfile.pemasaran || {
            saluran_pemasaran: [],
          };

          existingProfile.permasalahan = existingProfile.permasalahan || [];

          existingProfile.riwayat_pelatihan =
            existingProfile.riwayat_pelatihan || [];

          existingProfile.url_foto_produk =
            existingProfile.url_foto_produk || [];

          Object.assign(form, existingProfile);

          if (
            form.tenaga_kerja &&
            (form.tenaga_kerja.jumlah_laki > 0 ||
              form.tenaga_kerja.jumlah_perempuan > 0)
          ) {
            hasEmployees.value = "ya";
          }

          await populateExistingAddress();
        }
      }

      loading.initial = false;
      await nextTick();

      // SEKARANG, elemennya dijamin sudah ada di DOM
      const popoverTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="popover"]')
      );
      popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new Popover(popoverTriggerEl);
      });
    });
    onUnmounted(() => {
      popoverList.forEach((popover) => {
        if (popover) {
          popover.dispose();
        }
      });
    });
    watch(hasEmployees, (newValue) => {
      if (newValue === "tidak") {
        form.tenaga_kerja.jumlah_laki = null;

        form.tenaga_kerja.jumlah_perempuan = null;
      }
    });

    watch(
      () => selected.province,

      async (newVal, oldVal) => {
        if (newVal === oldVal) return;

        lists.regencies = [];

        selected.regency = null;

        form.profil.provinsi = newVal ? newVal.name : "";

        if (newVal) {
          loading.regencies = true;

          try {
            lists.regencies = await fetchApi(
              `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${newVal.id}.json`
            );
          } finally {
            loading.regencies = false;
          }
        }
      }
    );

    watch(
      () => selected.regency,

      async (newVal, oldVal) => {
        if (newVal === oldVal) return;

        lists.districts = [];

        selected.district = null;

        form.profil.kota = newVal ? newVal.name : "";

        if (newVal) {
          loading.districts = true;

          try {
            lists.districts = await fetchApi(
              `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${newVal.id}.json`
            );
          } finally {
            loading.districts = false;
          }
        }
      }
    );

    watch(
      () => selected.district,

      async (newVal, oldVal) => {
        if (newVal === oldVal) return;

        lists.villages = [];

        selected.village = null;

        form.profil.kecamatan = newVal ? newVal.name : "";

        if (newVal) {
          loading.villages = true;

          try {
            lists.villages = await fetchApi(
              `https://www.emsifa.com/api-wilayah-indonesia/api/villages/${newVal.id}.json`
            );
          } finally {
            loading.villages = false;
          }
        }
      }
    );

    watch(
      () => selected.village,

      (newVal) => {
        form.profil.desa = newVal ? newVal.name : "";
      }
    );

    const addPelatihan = () => {
      if (!form.riwayat_pelatihan) {
        form.riwayat_pelatihan = [];
      }

      form.riwayat_pelatihan.push({
        jenis: "",

        penyelenggara: "",

        tanggal: "",

        dampak: "",
      });
    };

    const removePelatihan = (index) => {
      form.riwayat_pelatihan.splice(index, 1);
    };

    const addPermasalahan = () => {
      if (!form.permasalahan) {
        form.permasalahan = [];
      }

      form.permasalahan.push({ kendala: "", kebutuhan_bantuan: "" });
    };

    const removePermasalahan = (index) => {
      form.permasalahan.splice(index, 1);
    };

    const handleFileSelect = (event, type) => {
      const files = event.target.files;
      if (!files || files.length === 0) return;

      if (type === "fotoProduk") {
        const MAX_PHOTOS = 4;
        const existingPhotosCount = form.url_foto_produk?.length || 0;
        const newPhotosCount = files.length;
        if (existingPhotosCount + newPhotosCount > MAX_PHOTOS) {
          alert(`Maksimal ${MAX_PHOTOS} foto produk diizinkan.`);
          event.target.value = null;
          return;
        }
        fileRefs.fotoProduk = files;
      } else {
        // Ini akan menangani dokumenIzin, fotoLokasi, dan fotoProduksi
        fileRefs[type] = files[0];
      }
    };

    const handleSubmit = async () => {
      if (!user.value)
        return alert("Sesi Anda telah berakhir. Silakan login kembali.");
      isSaving.value = true;
      try {
        const userId = user.value.id;
        const businessSlug = slugify(form.profil.nama_usaha) || "dokumen";
        const BUCKET_NAME = "dokumen.ikm";
        let {
          url_dokumen_izin,
          url_foto_produk,
          url_foto_lokasi,
          url_foto_produksi,
        } = form;

        // Upload dokumen izin
        if (fileRefs.dokumenIzin) {
          const file = fileRefs.dokumenIzin;
          const filePath = `${userId}/${businessSlug}/${Date.now()}_${
            file.name
          }`;
          await supabase.storage
            .from(BUCKET_NAME)
            .upload(filePath, file, { upsert: true });
          url_dokumen_izin = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(filePath).data.publicUrl;
        }
        // Upload foto produksi
        if (fileRefs.fotoProduksi) {
          const file = fileRefs.fotoProduksi;
          const filePath = `${userId}/${businessSlug}/${Date.now()}_${
            file.name
          }`;
          await supabase.storage
            .from(BUCKET_NAME)
            .upload(filePath, file, { upsert: true });
          url_foto_produksi = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(filePath).data.publicUrl;
        }
        // Upload foto lokasi
        if (fileRefs.fotoLokasi) {
          const file = fileRefs.fotoLokasi;
          const filePath = `${userId}/${businessSlug}/${Date.now()}_${
            file.name
          }`;
          await supabase.storage
            .from(BUCKET_NAME)
            .upload(filePath, file, { upsert: true });
          url_foto_lokasi = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(filePath).data.publicUrl;
        }
        // Upload foto produk (multiple)
        if (fileRefs.fotoProduk) {
          const newUrls = [];
          for (const file of fileRefs.fotoProduk) {
            const filePath = `${userId}/${businessSlug}/${Date.now()}_${
              file.name
            }`;
            await supabase.storage
              .from(BUCKET_NAME)
              .upload(filePath, file, { upsert: true });
            newUrls.push(
              supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath).data
                .publicUrl
            );
          }
          url_foto_produk = [...(form.url_foto_produk || []), ...newUrls];
        }

        const dataToUpsert = {
          user_id: userId,
          updated_at: new Date(),
          profil: form.profil,
          produk: form.produk,
          keuangan: form.keuangan,
          tenaga_kerja: form.tenaga_kerja,
          riwayat_pelatihan: form.riwayat_pelatihan,
          pemasaran: form.pemasaran,
          permasalahan: form.permasalahan,
          url_dokumen_izin,
          url_foto_produk,
          url_foto_lokasi,
          url_foto_produksi, // Sertakan URL baru saat menyimpan
        };

        const { error } = await supabase
          .from("profil_ikm")
          .upsert(dataToUpsert, { onConflict: "user_id" });
        if (error) throw error;

        alert("Data usaha dan dokumen berhasil disimpan!");
        router.push({ name: "Dashboard" });
      } catch (error) {
        console.error("Error menyimpan data IKM:", error);
        alert("Gagal menyimpan data: " + error.message);
      } finally {
        isSaving.value = false;
      }
    };

    return {
      form,

      isSaving,

      loading,

      handleSubmit,

      lists,

      selected,

      addPelatihan,

      removePelatihan,

      addPermasalahan,

      removePermasalahan,

      handleFileSelect,

      getOriginalFileName,

      slugify,

      hasEmployees,
    };
  },
};
</script>

<style scoped>
.card-header h3 {
  margin-bottom: 0;
}

.bg-light {
  background-color: #f8f9fa !important;
}

.img-thumbnail {
  border: 1px solid #dee2e6;

  border-radius: 0.25rem;

  padding: 0.25rem;
}
.bi-info-circle-fill {
  cursor: pointer;
}
</style>
