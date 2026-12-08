// Konfigurasi default (API key & model disimpan di localStorage dari halaman input)
const CONFIG = {
  DEFAULT_MODEL: "openrouter/free",
  API_URL: "https://openrouter.ai/api/v1/chat/completions",
  DATA_FILE: "gongbu.txt",     // file data sumber (di folder yang sama)
  MAX_TOKENS: 4000,
  RETRIES: 2,                  // ulangi otomatis kalau gagal sementara (rate limit, dll.)
  TIMEOUT_MS: 180000,

  // Hanya dipakai di halaman sampul file DOCX
  DOC_TITLE: "GONGBU CAFE",
  DOC_SUBTITLE: "Korean Study Cafe",
  DOC_PURPOSE: "Disusun untuk Memenuhi Tugas Mata Kuliah AI For Business",
  DOC_AUTHORS: [
    { name: "Bryan Yang", nim: "130226007" },
    { name: "Christian Jaya Saputra", nim: "130226030" },
    { name: "Helen Iskandar", nim: "130226037" },
    { name: "Clarissa Aurelia Susanto", nim: "130226045" }
  ],
  DOC_INSTITUTION: ["PROGRAM STUDI MANAJEMEN", "FAKULTAS BISNIS DAN EKONOMIKA", "UNIVERSITAS SURABAYA"],
  DOC_YEAR: "2026",
  LOGO_FILE: "logo.png"        // logo sampul (opsional), taruh di folder yang sama
};