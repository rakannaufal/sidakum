// SIDAKUM_FE/src/supabaseClient.js

import { createClient } from "@supabase/supabase-js";

// Mengambil URL dan Key dari variabel lingkungan yang sudah Anda atur
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // Untuk Vite
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY; // Untuk Vite

// Periksa apakah variabel lingkungan sudah dimuat dengan benar
if (!supabaseUrl || !supabaseKey) {
  console.error(
    "Supabase URL or Key is not defined in environment variables. Please check your .env file."
  );
}

// Inisialisasi Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase; // Ekspor instance supabase agar bisa digunakan di komponen lain
