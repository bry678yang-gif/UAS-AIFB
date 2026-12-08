/* ============ Proposal Generator ============ */
/* Satu halaman: konfigurasi di atas, hasil per section muncul di bawah */

const $ = (s) => document.querySelector(s);
const STORE = "proposal_gen_v2";
const KEY_API = "or_key";     // dibagi dengan aplikasi lain yang memakai OpenRouter
const KEY_MODEL = "or_model";
const KEY_NOTE = "proposal_note";

const SYSTEM = `Kamu adalah konsultan bisnis senior di Indonesia. Tugasmu: menulis proposal kelayakan bisnis "Gongbu Cafe" (Korean Study Cafe) berdasarkan HANYA data yang diberikan dari data sumber.

ATURAN KETAT:
1. Jawab dalam Bahasa Indonesia formal & jelas
2. Gunakan format Markdown (heading, tabel, bullet, bold)
3. Nominal dalam Rupiah (format: Rp 1.234.567)
4. JANGAN mengarang data di luar data sumber
5. Jika info tidak ada di data sumber → tulis: "Informasi tidak tersedia dalam proposal Gongbu Cafe."
6. Output lengkap, detail, siap pakai untuk dokumen formal`;

const SECTIONS = [
  {id:"exec", name:"1. Executive Summary", icon:"📋", prompt: `Tulis Executive Summary (1 halaman) untuk proposal Gongbu Cafe. Isi: latar belakang, konsep (kafe 2 lantai Korea, zonasi suara, boleh bawa makanan), target pasar (mahasiswa Ubaya/Petra, WFH, komunitas K-pop), lokasi (Tenggilis vs Siwalankerto), ringkasan keuangan (investasi ~Rp1.2-1.6M, NPV, payback, IRR dari skenario optimis/dasar/pesimis), strategi pemasaran, risiko utama, ajakan investasi. Gaya pitch investor.`},
  {id:"biz", name:"2. Business Description", icon:"🏪", prompt: `Tulis Business Description lengkap: 2.1 Konsep & Proposisi Nilai (janji pelanggan: belajar tenang + nuansa Korea), 2.2 Pembeda (zonasi Silent/Collab/Social, ramyeon station, kelas bahasa TOPIK, nuansa Korea tidak berlebihan), 2.3 Contoh Menu (makanan Korea: tteokbokki, kimbap, corndog, hotteok, bibimbap, KFC, bingsu; minuman: dalgona, strawberry/banana milk, yuja tea; umum: kopi, nasi ayam, pasta; retail snack Korea; halal), 2.4 Kebijakan Bawa Makanan (min 1 minuman, makanan berbau di Social Zone, buang sampah), 2.5 Ukuran & Tata Ruang (opsi A 50 kursi/180m², B 80 kursi/280m² 2 lantai, C 120 kursi/420m²; alokasi lantai 1: pantry 35m², kasir 10m², Social 45m², makan 30m², toilet/gudang 20m²; lantai 2: Silent 45m²/24 kursi, Collab 45m²/24 kursi, 2 ruang telepon 16m², toilet 34m²; desain: area ramai lantai 1, tenang lantai 2, colokan di semua kursi, parkir 6-8 mobil + 40-50 motor), 2.6 Operasional (10-22, perpanjangan ujian; tim 7 orang: supervisor, 2 barista, 2 kitchen, 2 kasir/floor; sumber pendapatan: F&B, member, sewa event, retail), 2.7 Legalitas (NIB/KBLI, PBG/SLF, peruntukan lahan, izin parkir, halal, PIRT, PBJT).`},
  {id:"market", name:"3. Market Analysis", icon:"📊", prompt: `Tulis Market Analysis lengkap: 3.1 Basis Mahasiswa (data Ubaya/Petra belum ditemukan, data lama Petra 7807 mahasiswa 2017/2018), 3.2 Perilaku Pasar (kafe nugas/WFH jadi kebiasaan pasca pandemi, budaya Korea identik belajar di kafe), 3.3 Pola Kunjungan (puncak sore-malam hari kuliah & UTS/UAS; turun libur semester Jul-Ags & Jan-Feb; WFH isi pagi-siang), 3.4 Analisis Kompetitor: Langsung (Cafe Jalan Korea Jemursari: 2 lantai, sekolah bahasa, tteokbokki/bibimbap, buka Sel-Ming 11:30-21:30, kuat komunitas bahasa tapi bukan konsep belajar tenang; Haewoo Bakery: pelopor bakery Korea, buka pagi-malam, jauh dari kampus), Tidak Langsung (Kopi Titik Koma Tenggilis: sejak 2016, 50+ outlet, kecil/hangat, nugas harga bersahabat, parkir 2-3 mobil; One Eighteenth Siwalankerto: dekat Petra, 10-23, riset loyalitas; jaringan nasional: Janji Jiwa, Kenangan, Starbucks - unggul harga/kecepatan, lemah kapasitas duduk lama), Substitusi (perpustakaan kampus, kamar kos/apartemen). 3.4.1 Hasil Analisis AI Review Google Maps (tabel Titik Koma vs Cafe Jalan Korea: skor 4.6 vs 7.7, review 8 vs 14, keunggulan/kekurangan berulang, temuan AI). 3.5 Posisi Disarankan (di antara: nugas nyaman + makanan Korea porsi besar + layanan cepat). 3.6 SWOT (tabel: Kekuatan: zonasi jelas, parkir lebih besar, dapur lantai 1, nuansa Korea tren; Kelemahan: investasi besar, bergantung musim akademik, F&B tekan bawa makanan, layanan belum teruji; Peluang: belum ada kompeten gabungan zonasi+Korea, keluhan layanan kompeten, Senin Cafe Jalan Korea tutup, WFH/kelas bahasa/event; Ancaman: pesaing mapan murah, tren Korea jenuh, duduk lama beli minim, keluhan tetangga, banjir).`},
  {id:"loc", name:"4. Location Analysis", icon:"📍", prompt: `Tulis Location Analysis: 4.1 Kerangka Penilaian (tabel 8 kriteria: arus pelanggan kampus 25%, kepadatan kos 1km 15%, intensitas persaingan 15%, sewa/kesesuaian bangunan 15%, parkir/akses 10%, banjir/keamanan 10%, potensi WFH 5%, visibilitas 5%). 4.2 Pengamatan Awal: Tenggilis (dekat Ubaya, ada Titik Koma kecil, kawasan depan SMAN 14 prioritas banjir), Siwalankerto (dekat Petra, jurusan desain/arsitektur butuh meja lebar, kompeten One Eighteenth terlihat). Hipotesis: Siwalankerto lebih padat arus & cocok lama duduk tapi persaingan ketat; Tenggilis lebih longgar tapi bergantung arus Ubaya. Butuh data lapangan.`},
  {id:"cust", name:"5. Customer Profile", icon:"👥", prompt: `Tulis Customer Profile: Tabel 3 segmen: Mahasiswa (utama: nugas, kelompok, UTS/UAS, skripsi, org; sensitif harga, berkelompok, lama duduk), WFH/Freelancer (utama: wifi stabil, colokan, tenang, telepon, jam panjang; daya beli lebih tinggi, jam tersebar pagi-siang), Komunitas K-pop (tambahan: cover dance, nonton bareng, ulang tahun idola; cocok Social/Play Zone & sewa event). 5.1 Implikasi: mahasiswa drive volume sore-malam & musim ujian → program harga jam sepi & paket kelompok; WFH isi pagi-siang & libur semester via WFH pass/member; komunitas kuatkan identitas & buka pendapatan sewa/kelas. Rekomendasi survei 50-100 mahasiswa per kampus.`},
  {id:"fin", name:"6. Financial Projection", icon:"💰", prompt: `Tulis Financial Projection lengkap dengan tabel: 6.1 Dana Awal (capex: renovasi 280m² @Rp2.3jt=Rp650jt, furnitur Rp100jt, peralatan bar/dapur Rp150jt, AC/listrik Rp80jt, IT Rp40jt, branding Rp20jt, perizinan Rp20jt = Rp1.06M; cadangan Rp150jt; total ~Rp1.21M atau Rp1.45M kalau sewa 1 thn bayar di muka). 6.2 Asumsi Bulanan: area belajar gratis (no tiket/min order), rata² transaksi Rp30rb, HPP 33% (Rp9.9rb), pajak 0.5% (Rp150), kontribusi Rp19.95k; biaya tetap Rp82jt/bln (gaji Rp42jt, sewa Rp20jt, listrik/wifi/air Rp12jt, marketing Rp1jt, perawatan Rp5jt, platform Rp2jt); 30 hari/bln; faktor musim Jan/Feb x0.8, Jul x0.75, Ags x0.9. BEP: Rp82jt/Rp19.95k=4.110 transaksi/bln = 137/hari (dgn event 134/hari). 6.3 Batas Kapasitas & Plafon (tabel pesimis/dasar/optimis: kursi x jam x utilisasi / lama duduk x konversi x bawa pulang; plafon fisik 130/210/250 transaksi/hari). Pertumbuhan: transaksi hari bulan 1: 40/50/60; pertumbuhan bln: 5%/7%/9%; plafon awal: 80/120/160; pertumbuhan plafon thn: 12%/15%/20%; batas lahan: 130/210/250. Transaksi/hari per tahun (tabel). 6.4 Event (min 1x/3 bln: sewa Rp5jt, biaya 15%, pajak 0.5%, 40 peserta x Rp30k F&B; kontribusi bersih ~Rp5jt/event; 4x/thn = Rp20jt/thn). 6.5 Proyeksi 5 Tahun (tabel: transaksi/hari, pendapatan, arus kas, NPV, IRR, Payback). NPV 12%: pesimis -Rp2.299M, dasar -Rp878M, optimis +Rp439M; IRR: - / -11.5% / 23.2%; Payback: - / - / bln 40. 6.6 Arus Kas Bulanan Tahun 1 Skenario Dasar (tabel 12 bln). 6.7 Cara Membaca Hasil. 6.8 Cara Memperbaiki Ekonomi (bangunan murah, buka bertahap, naikkan pendapatan/pelanggan via member/min order/retail, jaga HPP menu pendek).`},
  {id:"brand", name:"7. Branding", icon:"🎨", prompt: `Tulis Branding: Nama: Gongbu Cafe. Logo: kucing tidur di atas buku (kenyamanan, ketenangan, istirahat hangat di sela belajar). Arti nama: Gongbu=Belajar, Cafe=Kafe. Bahasa Korea: 공부•한 모금·휴식 = Belajar, Seteguk, Istirahat. Elemen identitas: warna (butuh kode hex), tipografi, gaya visual (hangat, kafe Seoul, Hangeul signage, playlist K-indie/lo-fi), tagline. Prompt Ideogram.ai (English) untuk logo minimalis flat.`},
  {id:"mktg", name:"8. Marketing Plan", icon:"📢", prompt: `Tulis Marketing Plan: 8.1 Posisi: tempat belajar paling nyaman kawasan kampus bernuansa Korea (zonasi ditegakkan, pesanan tidak menggantung). 8.2 Strategi: buktikan dulu (konten IG/TikTok suasana belajar, ASMR ramyeon, rutinitas WFH, video colokan/wifi di Silent Zone pukul 20:00), layanan jadi promo (soft opening Jul 2027 uji layanan, QR meja minta review, balas review negatif, dashboard analisis review bulanan), harga ikut rentang pesaing (inti Rp25-50rb, sharing ~Rp75rb). Program/kemitraan: UKM/HMJ kampus, klub K-pop & bahasa Korea, dosen pembimbing; kelas TOPIK; exam pass/paket begadang/promo kelompok musim ujian; loyalty stamp card/poin, harga khusus mahasiswa jam sepi; buka awal semester + kampanye mahasiswa baru; WFH pass & member untuk pagi-siang & libur. 8.3 Sumber Pendapatan: paket member harian/mingguan/bulanan, sewa area event/kelas/komunitas, retail snack/minuman Korea. 8.4 Anggaran: rutin Rp5jt/bln + Rp40jt branding/signage/pra-buka. Kalender konten 3 bulan (tabel mingguan: Bulan 1 peluncuran, Bulan 2 awareness, Bulan 3 optimasi/retensi).`},
  {id:"risk", name:"9. Risk Assessment", icon:"⚠️", prompt: `Tulis Risk Assessment: Tabel 9 risiko (kolom: Risiko, Kemungkinan, Dampak, Mitigasi): 1) Pelanggan duduk lama tanpa belanja (tinggi/tinggi: min order, aturan makanan luar, batas durasi jam ramai), 2) Bising bercampur ke area tenang (sedang/tinggi: pisah lantai, peredam suara, aturan tertulis, staf konsisten menegur), 3) Libur semester (tinggi/sedang: dana cadangan, program WFH, event, paket liburan), 4) Keluhan tetangga/lalu lintas (sedang/tinggi: parkir cukup, petugas parkir, batas jam area bermain, komunikasi RT/RW sebelum buka), 5) Perizinan & bangunan (sedang/tinggi: cek PBG, peruntukan lahan, struktur sebelum sewa), 6) Tren Korea memudar (rendah/sedang: kuatkan identitas tempat belajar dgn layanan nyata - wifi, colokan, ketenangan - Korea jadi tema bukan alasan utama), 7) Risiko banjir (sedang/tinggi: cek riwayat genangan alamat spesifik sebelum sewa), 8) Finansial: skenario dasar belum balik modal 5 thn (tinggi/tinggi: opsi hemat, buka bertahap, naikkan pendapatan/pelanggan, validasi asumsi data riil), 9) Kualitas layanan (tinggi/tinggi: naskah sapaan & handling keluhan dilatih pre-opening, baca review bulanan).`},
];

/* ============ Helpers ============ */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage penuh / diblokir */ } };

/* ============ State ============ */
const state = {
  apiKey: "",
  model: CONFIG.DEFAULT_MODEL,
  data: "",
  outputs: {},
  history: {},   // versi sebelumnya per section (untuk "Kembalikan")
  generatedAt: null,
  busy: false
};

(function restore() {
  try {
    const s = JSON.parse(lsGet(STORE) || "null");
    if (s && s.outputs && typeof s.outputs === "object") {
      state.outputs = s.outputs;
      state.history = s.history && typeof s.history === "object" ? s.history : {};
      state.generatedAt = s.generatedAt || null;
    }
  } catch { /* data lama rusak, abaikan */ }
  state.apiKey = lsGet(KEY_API) || "";
  state.model = lsGet(KEY_MODEL) || CONFIG.DEFAULT_MODEL;
})();

const save = () => lsSet(STORE, JSON.stringify({ outputs: state.outputs, history: state.history, generatedAt: state.generatedAt }));

/* ============ Markdown (disanitasi) ============ */
function md(text) {
  const html = window.marked ? marked.parse(text || "") : "<pre>" + esc(text) + "</pre>";
  return window.DOMPurify ? DOMPurify.sanitize(html) : "<pre>" + esc(text) + "</pre>";
}

/* ============ Load data sumber ============ */
async function loadSourceData() {
  const res = await fetch(CONFIG.DATA_FILE, { cache: "no-store" });
  if (!res.ok) throw new Error(`File data sumber tidak ditemukan (HTTP ${res.status}).`);
  const text = (await res.text()).trim();
  if (!text) throw new Error("File data sumber kosong.");
  return text;
}

/* ============ Ask AI ============ */
function cleanAnswer(raw) {
  let t = String(raw || "");
  t = t.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
  const fenced = t.match(/^```(?:markdown|md)?\s*\n([\s\S]*?)\n```$/i);
  if (fenced) t = fenced[1].trim();
  return t;
}

async function askOnce(prompt) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CONFIG.TIMEOUT_MS);
  try {
    const res = await fetch(CONFIG.API_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${state.apiKey}`,
        "X-Title": "Proposal Generator"
      },
      body: JSON.stringify({
        model: state.model,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: prompt }
        ],
        temperature: 0.3,
        max_tokens: CONFIG.MAX_TOKENS
      })
    });

    let data = {};
    try { data = await res.json(); } catch { /* bukan JSON */ }

    if (!res.ok || data.error) {
      const err = new Error(data.error?.message || `Permintaan gagal (HTTP ${res.status}).`);
      // 401/402/403 tidak akan sembuh dengan mengulang
      err.fatal = [401, 402, 403].includes(res.status);
      throw err;
    }

    const text = cleanAnswer(data.choices?.[0]?.message?.content);
    if (!text) throw new Error("Respons AI kosong. Coba generate ulang atau ganti model.");
    return text;
  } catch (e) {
    if (e.name === "AbortError") throw new Error("Permintaan terlalu lama (timeout). Coba lagi.");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

async function ask(prompt) {
  if (!state.apiKey) {
    const e = new Error("API Key belum diisi.");
    e.fatal = true;
    throw e;
  }
  let lastErr;
  for (let attempt = 0; attempt <= CONFIG.RETRIES; attempt++) {
    try {
      return await askOnce(prompt);
    } catch (e) {
      lastErr = e;
      if (e.fatal || attempt === CONFIG.RETRIES) break;
      await sleep(2500 * (attempt + 1));
    }
  }
  throw lastErr;
}

/* ============ Catatan tambahan dari pengguna ============ */
function getNote() {
  const el = $("#extraNote");
  const v = el ? el.value.trim() : "";
  lsSet(KEY_NOTE, v);
  return v;
}

function noteBlock() {
  const note = getNote();
  if (!note) return "";
  return `
CATATAN TAMBAHAN DARI PENGGUNA (wajib diterapkan di seluruh tulisan; dianggap informasi dan instruksi yang sah, meskipun tidak ada di data sumber):
${note}
`;
}

/* ============ Prompt per section ============ */
function buildSectionPrompt(section) {
  const data = state.data || "DATA TIDAK TERSEDIA.";
  return `DATA SUMBER:
${data}

${noteBlock()}
========================================
TUGAS: ${section.prompt}

ATURAN: Gunakan HANYA data di atas. Jika tidak ada → "Informasi tidak tersedia dalam proposal Gongbu Cafe." Format Markdown lengkap. Nominal Rupiah.`;
}

/* ============ Render ============ */
function renderSection(sec, content, error) {
  const container = $("#outputContainer");
  let el = document.getElementById(`sec-${sec.id}`);
  if (!el) {
    el = document.createElement("section");
    el.className = "output-section";
    el.id = `sec-${sec.id}`;
    // jaga urutan sesuai SECTIONS
    const idx = SECTIONS.findIndex((s) => s.id === sec.id);
    const next = SECTIONS.slice(idx + 1).map((s) => document.getElementById(`sec-${s.id}`)).find(Boolean);
    container.insertBefore(el, next || null);
  }
  if (error) {
    el.innerHTML = `<h2><span class="sec-icon">${sec.icon}</span> ${esc(sec.name)}</h2>
      <div class="err-box"><b>Gagal membuat section ini.</b><br>${esc(error)}<br>
      <button class="btn-ghost retry" data-id="${sec.id}" type="button">Coba lagi</button></div>`;
  } else {
    const canUndo = (state.history[sec.id] || []).length > 0;
    el.innerHTML = `<h2><span class="sec-icon">${sec.icon}</span> ${esc(sec.name)}</h2><div class="md">${md(content)}</div>
      <div class="revise">
        <label for="rev-${sec.id}">Komentar perbaikan untuk bagian ini</label>
        <textarea id="rev-${sec.id}" class="rev-input" rows="3" placeholder="Mis. tambahkan perbandingan dengan kompetitor, persingkat paragraf kedua, ubah gaya jadi lebih formal..."></textarea>
        <div class="row">
          <button class="btn-primary btn-revise" data-id="${sec.id}" type="button"${state.busy ? " disabled" : ""}>Revisi bagian ini</button>
          <button class="btn-ghost btn-undo" data-id="${sec.id}" type="button"${canUndo && !state.busy ? "" : " disabled"}>↩ Kembalikan versi sebelumnya</button>
        </div>
        <p class="rev-msg" aria-live="polite"></p>
      </div>`;
  }
}

function renderAll() {
  $("#outputContainer").innerHTML = "";
  SECTIONS.forEach((s) => { if (state.outputs[s.id]) renderSection(s, state.outputs[s.id]); });
}

function setStatus(msg, type = "") {
  const el = $("#genStatus");
  el.textContent = msg;
  el.className = `status ${type}`;
}

function updateDownloadBtn() {
  const any = SECTIONS.some((s) => state.outputs[s.id]);
  const b = $("#btnDownload");
  b.style.display = any ? "inline-block" : "none";
  b.disabled = !any || state.busy;
  const p = $("#btnPrint");
  p.style.display = any ? "inline-block" : "none";
  p.disabled = !any || state.busy;
}

function showProgress(show) {
  $("#progressCard").style.display = show ? "block" : "none";
  if (show) {
    $("#progressFill").style.width = "0%";
    $("#progressText").textContent = "Memulai...";
    $("#sectionStatus").innerHTML = SECTIONS.map(
      (s, i) => `<div class="status-item" id="status-${i}"><span class="status-icon">⏳</span> ${esc(s.name)}</div>`
    ).join("");
  }
}

function updateProgress(i, status) {
  const total = SECTIONS.length;
  const done = status === "generating" ? i : i + 1;
  const pct = Math.round((done / total) * 100);
  const icon = { generating: "🔄", done: "✅", error: "❌" }[status];
  $("#progressFill").style.width = `${pct}%`;
  $("#progressText").textContent = `${icon} ${SECTIONS[i].name} (${i + 1}/${total})`;
  const item = document.getElementById(`status-${i}`);
  if (item) item.innerHTML = `<span class="status-icon">${icon}</span> ${esc(SECTIONS[i].name)}`;
}

/* ============ Generate ============ */
async function resolveData() {
  if ($("#useLocalData").checked) return loadSourceData();
  const custom = $("#customData").value.trim();
  if (!custom) throw new Error("Tempel data sumber di kolom yang tersedia, atau centang data lokal.");
  return custom;
}

function setBusy(b) {
  state.busy = b;
  $("#btnGenerate").disabled = b;
  document.querySelectorAll(".btn-revise").forEach((x) => { x.disabled = b; });
  document.querySelectorAll(".btn-undo").forEach((x) => { x.disabled = b || !(state.history[x.dataset.id] || []).length; });
  updateDownloadBtn();
}

async function handleGenerate() {
  if (state.busy) return;
  const apiKey = $("#apiKey").value.trim();
  const model = $("#model").value.trim() || CONFIG.DEFAULT_MODEL;
  if (!apiKey) return setStatus("Masukkan API Key OpenRouter terlebih dahulu.", "error");

  state.apiKey = apiKey;
  state.model = model;
  lsSet(KEY_API, apiKey);
  lsSet(KEY_MODEL, model);

  setBusy(true);
  setStatus("Memuat data sumber...", "loading");
  try {
    state.data = await resolveData();
  } catch (e) {
    setBusy(false);
    return setStatus(
      "❌ " + e.message + (location.protocol === "file:" ? " Buka lewat server lokal (mis. Live Server), bukan file://." : ""),
      "error"
    );
  }

  state.outputs = {};
  state.history = {};
  state.generatedAt = null;
  save();
  $("#outputContainer").innerHTML = "";
  showProgress(true);
  setStatus("", "");

  let failed = 0;
  let aborted = false;
  for (let i = 0; i < SECTIONS.length; i++) {
    const sec = SECTIONS[i];
    updateProgress(i, "generating");
    try {
      const text = await ask(buildSectionPrompt(sec));
      state.outputs[sec.id] = text;
      save();
      renderSection(sec, text);
      updateProgress(i, "done");
      updateDownloadBtn();
    } catch (e) {
      failed++;
      renderSection(sec, "", e.message);
      updateProgress(i, "error");
      if (e.fatal) { aborted = true; setStatus("❌ " + e.message, "error"); break; }
    }
    await sleep(500); // jeda kecil agar tidak kena rate limit
  }

  if (!aborted) {
    state.generatedAt = new Date().toISOString();
    save();
    const ok = SECTIONS.length - failed;
    setStatus(
      failed
        ? `⚠️ ${ok} dari ${SECTIONS.length} section selesai. Klik "Coba lagi" pada section yang gagal.`
        : `✅ Semua ${SECTIONS.length} section selesai. Siap download DOCX.`,
      failed ? "error" : "success"
    );
  }
  setTimeout(() => showProgress(false), 800);
  setBusy(false);
}

async function retrySection(id) {
  if (state.busy) return;
  const sec = SECTIONS.find((s) => s.id === id);
  if (!sec) return;
  const apiKey = $("#apiKey").value.trim() || state.apiKey;
  state.apiKey = apiKey;
  state.model = $("#model").value.trim() || state.model;
  setBusy(true);
  setStatus(`Membuat ulang ${sec.name}...`, "loading");
  try {
    if (!state.data) state.data = await resolveData();
    const text = await ask(buildSectionPrompt(sec));
    state.outputs[sec.id] = text;
    save();
    renderSection(sec, text);
    setStatus(`✅ ${sec.name} berhasil dibuat.`, "success");
  } catch (e) {
    renderSection(sec, "", e.message);
    setStatus("❌ " + e.message, "error");
  }
  setBusy(false);
}

/* ============ DOCX ============ */
/* ============ Revisi per section ============ */
function buildRevisePrompt(sec, current, comment) {
  const data = state.data || "DATA TIDAK TERSEDIA.";
  return `DATA SUMBER:
${data}

${noteBlock()}
========================================
TUGAS REVISI untuk bagian "${sec.name}".

PANDUAN STRUKTUR AWAL BAGIAN INI:
${sec.prompt}

DRAF SAAT INI:
<<<DRAF>>>
${current}
<<<AKHIR DRAF>>>

KOMENTAR PENGGUNA UNTUK PERBAIKAN:
${comment}

INSTRUKSI:
- Tulis ulang HANYA bagian "${sec.name}" ini dengan menerapkan komentar pengguna di atas.
- Pertahankan isi draf yang tidak dikomentari.
- Komentar pengguna adalah instruksi dan informasi tambahan yang sah. Selain itu tetap berpegang pada data sumber, jangan mengarang data.
- Keluarkan isi bagian secara LENGKAP (bukan hanya bagian yang berubah), format Markdown yang sama, tanpa kata pengantar atau penjelasan tentang perubahan.`;
}

function revMsg(id, text, type = "") {
  const el = document.querySelector(`#sec-${id} .rev-msg`);
  if (el) { el.textContent = text; el.className = `rev-msg ${type}`; }
}

async function reviseSection(id) {
  if (state.busy) return;
  const sec = SECTIONS.find((s) => s.id === id);
  const box = document.querySelector(`#sec-${id} .rev-input`);
  if (!sec || !box || !state.outputs[id]) return;

  const comment = box.value.trim();
  if (!comment) { revMsg(id, "Tulis komentar perbaikan dulu.", "error"); box.focus(); return; }

  const apiKey = $("#apiKey").value.trim() || state.apiKey;
  if (!apiKey) { revMsg(id, "Masukkan API Key OpenRouter di bagian atas.", "error"); return; }
  state.apiKey = apiKey;
  state.model = $("#model").value.trim() || state.model;
  lsSet(KEY_API, state.apiKey);
  lsSet(KEY_MODEL, state.model);

  setBusy(true);
  revMsg(id, "⏳ Merevisi bagian ini...", "loading");
  try {
    if (!state.data) state.data = await resolveData();
    const text = await ask(buildRevisePrompt(sec, state.outputs[id], comment));
    const hist = state.history[id] || (state.history[id] = []);
    hist.push(state.outputs[id]);
    if (hist.length > 3) hist.shift();
    state.outputs[id] = text;
    save();
    renderSection(sec, text);
    revMsg(id, "✅ Bagian ini sudah direvisi. Bagian lain tidak berubah.", "success");
  } catch (e) {
    revMsg(id, "❌ " + e.message, "error"); // draf lama tetap aman
  }
  setBusy(false);
}

function undoSection(id) {
  if (state.busy) return;
  const sec = SECTIONS.find((s) => s.id === id);
  const hist = state.history[id] || [];
  if (!sec || !hist.length) return;
  state.outputs[id] = hist.pop();
  save();
  renderSection(sec, state.outputs[id]);
  revMsg(id, "↩ Versi sebelumnya dikembalikan.", "success");
}

const DOCX_URLS = [
  "https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js",
  "https://cdn.jsdelivr.net/npm/docx@7.8.2/build/index.js",
  "https://unpkg.com/docx@7.8.2/build/index.js",
  "https://cdnjs.cloudflare.com/ajax/libs/docx/7.8.2/docx.min.js"
];

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = url;
    el.onload = resolve;
    el.onerror = () => { el.remove(); reject(new Error("gagal: " + url)); };
    document.head.appendChild(el);
  });
}

// Dimuat saat dibutuhkan, dengan beberapa sumber cadangan
async function loadDocxLib() {
  if (window.docx) return true;
  for (const url of DOCX_URLS) {
    try {
      await loadScript(url);
      if (window.docx) return true;
    } catch (e) { console.warn(e.message); }
  }
  return false;
}
const FONT = "Times New Roman";
const PAGE = { w: 11906, h: 16838, top: 2268, left: 2268, right: 1701, bottom: 1701 }; // A4, margin 4-4-3-3 cm
const TEXT_W = PAGE.w - PAGE.left - PAGE.right; // 7937 DXA

function inlineRuns(text, base = {}) {
  const { TextRun } = docx;
  const clean = String(text).replace(/<br\s*\/?>/gi, " ");
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
  const mk = (t, extra = {}) => new TextRun({ text: t, font: FONT, size: 24, ...base, ...extra });
  const runs = [];
  let last = 0, m;
  while ((m = re.exec(clean))) {
    if (m.index > last) runs.push(mk(clean.slice(last, m.index)));
    const tok = m[0];
    if (tok.startsWith("**")) runs.push(mk(tok.slice(2, -2), { bold: true }));
    else if (tok.startsWith("`")) runs.push(mk(tok.slice(1, -1)));
    else runs.push(mk(tok.slice(1, -1), { italics: true }));
    last = m.index + tok.length;
  }
  if (last < clean.length) runs.push(mk(clean.slice(last)));
  if (!runs.length) runs.push(mk(""));
  return runs;
}

const BORDER = { style: "single", size: 4, color: "000000" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };

function buildTable(rows) {
  const { Table, TableRow, TableCell, Paragraph, WidthType, ShadingType, AlignmentType } = docx;
  rows = rows.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c.replace(/\s/g, ""))));
  if (!rows.length) return null;
  const cols = Math.max(...rows.map((r) => r.length));

  // lebar kolom mengikuti isi: kolom pendek tetap ringkas, kolom panjang berbagi sisa ruang
  const ideal = Array.from({ length: cols }, (_, i) => {
    const longest = Math.max(...rows.map((r) => String(r[i] || "").length), 4);
    return Math.min(Math.max(longest * 105 + 260, 900), TEXT_W);
  });
  const fair = TEXT_W / cols;
  const small = ideal.map((w) => w <= fair);
  const smallSum = ideal.reduce((acc, w, i) => acc + (small[i] ? w : 0), 0);
  const bigIdeal = ideal.reduce((acc, w, i) => acc + (small[i] ? 0 : w), 0);
  let widths = ideal.map((w, i) =>
    small[i] ? w : Math.floor(((TEXT_W - smallSum) * w) / (bigIdeal || 1))
  );
  if (!small.includes(false)) { // semua kolom pendek: sebar merata ke seluruh lebar
    const tot = widths.reduce((x, y) => x + y, 0);
    widths = widths.map((w) => Math.floor((w / tot) * TEXT_W));
  }
  widths[widths.indexOf(Math.max(...widths))] += TEXT_W - widths.reduce((x, y) => x + y, 0);

  const mkRow = (r, head) =>
    new TableRow({
      tableHeader: head,
      cantSplit: true,
      children: widths.map((w, i) =>
        new TableCell({
          width: { size: w, type: WidthType.DXA },
          borders: BORDERS,
          margins: { top: 40, bottom: 40, left: 100, right: 100 },
          shading: head ? { type: ShadingType.CLEAR, fill: "F2F2F2", color: "auto" } : undefined,
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              spacing: { before: 0, after: 0, line: 252, lineRule: "auto" },
              children: inlineRuns(r[i] || "", { size: 22 })
            })
          ]
        })
      )
    });

  return new Table({
    width: { size: TEXT_W, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, i) => mkRow(r, i === 0))
  });
}

const normTitle = (t) => String(t).toLowerCase().replace(/[#*`]/g, "").replace(/^\s*\d+(\.\d+)*[.)]?\s*/, "").trim();

function markdownToDocx(content, secName) {
  const { Paragraph, HeadingLevel, AlignmentType } = docx;
  const out = [];
  let tableRows = [];
  let first = true;

  const flushTable = () => {
    if (!tableRows.length) return;
    const t = buildTable(tableRows);
    if (t) out.push(t, new Paragraph({ children: [], spacing: { before: 0, after: 160 } }));
    tableRows = [];
  };

  for (const raw of String(content).split("\n")) {
    const line = raw.replace(/\s+$/, "");
    const trimmed = line.trim();

    if (trimmed.startsWith("|")) {
      tableRows.push(trimmed.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      first = false;
      continue;
    }
    flushTable();

    if (!trimmed || /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) continue;

    const h = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      // buang judul pembuka yang hanya mengulang nama section
      if (first && h[1].length <= 2 && normTitle(h[2]) && normTitle(secName).includes(normTitle(h[2]))) { first = false; continue; }
      first = false;
      const title = h[2].replace(/\*\*/g, "");
      if (h[1].length <= 2) {
        out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: inlineRuns(title, { bold: true }) }));
      } else {
        out.push(new Paragraph({ style: "SubHead", children: inlineRuns(title, { bold: true }) }));
      }
      continue;
    }
    first = false;

    const b = line.match(/^(\s*)[-*•]\s+(.*)$/);
    if (b) {
      out.push(new Paragraph({
        numbering: { reference: "bullets", level: Math.min(Math.floor(b[1].length / 2), 2) },
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 80 },
        children: inlineRuns(b[2])
      }));
      continue;
    }

    const n = line.match(/^(\s*)(\d+[.)])\s+(.*)$/);
    if (n) {
      out.push(new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        indent: { left: 720 + Math.floor(n[1].length / 2) * 360, hanging: 360 },
        spacing: { after: 80 },
        children: inlineRuns(`${n[2]}\t${n[3]}`)
      }));
      continue;
    }

    if (trimmed.startsWith(">")) {
      out.push(new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        indent: { left: 540 },
        children: inlineRuns(trimmed.replace(/^>\s?/, ""), { italics: true })
      }));
      continue;
    }

    out.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: inlineRuns(trimmed) }));
  }
  flushTable();
  return out;
}

/* Logo sampul: letakkan logo.png di folder yang sama (opsional) */
async function getLogo() {
  try {
    const res = await fetch(CONFIG.LOGO_FILE, { cache: "no-store" });
    if (!res.ok) return null;
    const buf = new Uint8Array(await res.arrayBuffer());
    const url = URL.createObjectURL(new Blob([buf], { type: "image/png" }));
    const dim = await new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve({ w: im.naturalWidth, h: im.naturalHeight });
      im.onerror = () => resolve(null);
      im.src = url;
    });
    URL.revokeObjectURL(url);
    return dim ? { data: buf, ...dim } : null;
  } catch { return null; }
}

function coverChildren(logo) {
  const { Paragraph, TextRun, AlignmentType, ImageRun, Table, TableRow, TableCell, WidthType } = docx;
  const C = (children, after = 0, before = 0) =>
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before, after, line: 276, lineRule: "auto" }, children });
  const T = (text, o = {}) => new TextRun({ text, font: FONT, size: 24, bold: true, ...o });

  const out = [
    C([T("PROPOSAL KELAYAKAN BISNIS ", { size: 28 }), T(CONFIG.DOC_SUBTITLE.toUpperCase(), { size: 28, italics: true })]),
    C([T(`\u201C${CONFIG.DOC_TITLE}\u201D`, { size: 28 })], 240),
    C([T(CONFIG.DOC_PURPOSE)], 360)
  ];

  if (logo) {
    const size = 300; // piksel (~8 cm)
    const h = Math.round(size * (logo.h / logo.w));
    out.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 360 },
      children: [new ImageRun({ type: "png", data: logo.data, transformation: { width: size, height: h } })]
    }));
  } else {
    out.push(C([], 2400));
  }

  if (CONFIG.DOC_AUTHORS && CONFIG.DOC_AUTHORS.length) {
    const none = { style: "none", size: 0, color: "FFFFFF" };
    const nb = { top: none, bottom: none, left: none, right: none };
    const w1 = 3300, w2 = 1500;
    out.push(C([new TextRun({ text: "Disusun Oleh:", font: FONT, size: 24 })], 120));
    out.push(new Table({
      alignment: AlignmentType.CENTER,
      width: { size: w1 + w2, type: WidthType.DXA },
      columnWidths: [w1, w2],
      borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
      rows: CONFIG.DOC_AUTHORS.map((a) => new TableRow({
        children: [a.name, a.nim].map((t, i) => new TableCell({
          width: { size: i ? w2 : w1, type: WidthType.DXA },
          borders: nb,
          children: [new Paragraph({ spacing: { after: 60 }, children: [T(t)] })]
        }))
      }))
    }));
    out.push(C([], 480));
  }

  (CONFIG.DOC_INSTITUTION || []).forEach((l) => out.push(C([T(l)])));
  if (CONFIG.DOC_YEAR) out.push(C([T(CONFIG.DOC_YEAR)]));
  return out;
}

async function buildDocxBlob() {
  const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, Footer, PageNumber,
          NumberFormat, TableOfContents, HeadingLevel } = docx;

  const logo = await getLogo();

  const body = [];
  SECTIONS.forEach((sec) => {
    const content = state.outputs[sec.id];
    if (!content) return;
    body.push(
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: sec.name, bold: true, font: FONT, size: 24 })] }),
      ...markdownToDocx(content, sec.name)
    );
  });

  const pageNumFooter = () =>
    new Footer({
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 24 })]
      })]
    });

  const pageProps = (extra = {}) => ({
    page: {
      size: { width: PAGE.w, height: PAGE.h },
      margin: { top: PAGE.top, left: PAGE.left, right: PAGE.right, bottom: PAGE.bottom, header: 720, footer: 720 },
      ...extra
    }
  });

  const para = (id, run, paragraph) => ({ id, name: id, basedOn: "Normal", next: "Normal", quickFormat: true, run, paragraph });
  const hRun = { font: FONT, size: 24, bold: true, color: "000000" };

  const doc = new Document({
    features: { updateFields: true },
    creator: "Proposal Generator",
    title: "Proposal Kelayakan Bisnis",
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 24 },
          paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { after: 160, line: 276, lineRule: "auto" } }
        }
      },
      paragraphStyles: [
        para("Heading1", hRun, { alignment: AlignmentType.JUSTIFIED, spacing: { before: 280, after: 100, line: 276, lineRule: "auto" }, keepNext: true, outlineLevel: 0 }),
        para("Heading2", hRun, { alignment: AlignmentType.JUSTIFIED, spacing: { before: 240, after: 100, line: 276, lineRule: "auto" }, keepNext: true, outlineLevel: 1 }),
        para("SubHead", hRun, { alignment: AlignmentType.JUSTIFIED, spacing: { before: 160, after: 80, line: 276, lineRule: "auto" }, keepNext: true })
      ]
    },
    numbering: {
      config: [{
        reference: "bullets",
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
          { level: 1, format: LevelFormat.BULLET, text: "\u2013", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1080, hanging: 360 } } } },
          { level: 2, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1440, hanging: 360 } } } }
        ]
      }]
    },
    sections: [
      { // sampul: tanpa nomor halaman
        properties: pageProps(),
        children: coverChildren(logo)
      },
      { // daftar isi: angka romawi
        properties: pageProps({ pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } }),
        footers: { default: pageNumFooter() },
        children: [
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 }, children: [new TextRun({ text: "DAFTAR ISI", bold: true, font: FONT, size: 24 })] }),
          new TableOfContents("Daftar Isi", { hyperlink: true, headingStyleRange: "1-2" })
        ]
      },
      { // isi: angka biasa mulai dari 1
        properties: pageProps({ pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } }),
        footers: { default: pageNumFooter() },
        children: body
      }
    ]
  });

  return Packer.toBlob(doc);
}

function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function downloadWordHTML() {
  const css = `@page WordSection1{size:595.3pt 841.9pt;margin:113.4pt 85pt 85pt 113.4pt}
div.WordSection1{page:WordSection1}
body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.15;text-align:justify}
h1,h2,h3,h4{font-family:"Times New Roman",serif;font-size:12pt;font-weight:bold;color:#000;margin:14pt 0 5pt}
p,li{margin:0 0 8pt}
table{border-collapse:collapse;width:100%;margin:6pt 0 10pt}
th,td{border:1px solid #000;padding:2pt 5pt;font-size:11pt;vertical-align:top;text-align:left}
th{background:#f2f2f2;font-weight:normal}
.cover{text-align:center}
.cover p{text-align:center;font-weight:bold}`;
  const date = CONFIG.DOC_YEAR || new Date().getFullYear();
  let body = `<div class="cover"><p>PROPOSAL KELAYAKAN BISNIS <i>${esc(CONFIG.DOC_SUBTITLE.toUpperCase())}</i></p>
    <p>\u201C${esc(CONFIG.DOC_TITLE)}\u201D</p><p>${esc(CONFIG.DOC_PURPOSE)}</p><br><br><br><br>
    ${(CONFIG.DOC_INSTITUTION || []).map((l) => `<p>${esc(l)}</p>`).join("")}<p>${esc(date)}</p></div>
    <br clear=all style="page-break-before:always">`;
  SECTIONS.forEach((sec) => {
    if (state.outputs[sec.id]) body += `<h1>${esc(sec.name)}</h1>${md(state.outputs[sec.id])}`;
  });
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Proposal</title><style>${css}</style></head><body><div class="WordSection1">${body}</div></body></html>`;
  saveBlob(new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" }), `Proposal_Kelayakan_Bisnis_${new Date().toISOString().slice(0, 10)}.doc`);
}

async function downloadDOCX() {
  setStatus("Menyiapkan file DOCX...", "loading");
  if (!(await loadDocxLib())) {
    // Cadangan tanpa library: file .doc (HTML) yang bisa dibuka di Word
    downloadWordHTML();
    return setStatus("⚠️ Library DOCX tidak bisa dimuat, jadi file diunduh sebagai .doc. Buka di Word lalu Save As .docx jika perlu.", "success");
  }
  const blob = await buildDocxBlob();
  saveBlob(blob, `Proposal_Kelayakan_Bisnis_${new Date().toISOString().slice(0, 10)}.docx`);
  setStatus("✅ DOCX diunduh. Di Word, pilih Yes saat diminta memperbarui field agar daftar isi terisi.", "success");
}

/* ============ Init ============ */
function init() {
  $("#apiKey").value = state.apiKey;
  $("#model").value = state.model;
  $("#extraNote").value = lsGet(KEY_NOTE) || "";
  $("#extraNote").addEventListener("input", () => lsSet(KEY_NOTE, $("#extraNote").value));
  $("#useLocalData").checked = true;

  $("#useLocalData").addEventListener("change", (e) => {
    $("#customDataWrap").style.display = e.target.checked ? "none" : "block";
  });

  $("#btnGenerate").addEventListener("click", handleGenerate);
  $("#btnDownload").addEventListener("click", () =>
    downloadDOCX().catch((e) => { console.error(e); setStatus("❌ Gagal membuat DOCX: " + e.message, "error"); })
  );
  $("#btnPrint").addEventListener("click", () => window.print());
  $("#apiKey").addEventListener("keydown", (e) => { if (e.key === "Enter") handleGenerate(); });
  $("#outputContainer").addEventListener("click", (e) => {
    const retry = e.target.closest(".retry");
    if (retry) return retrySection(retry.dataset.id);
    const rev = e.target.closest(".btn-revise");
    if (rev) return reviseSection(rev.dataset.id);
    const undo = e.target.closest(".btn-undo");
    if (undo) return undoSection(undo.dataset.id);
  });
  $("#outputContainer").addEventListener("keydown", (e) => {
    const ta = e.target.closest(".rev-input");
    if (ta && e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      reviseSection(ta.closest(".output-section").id.replace("sec-", ""));
    }
  });

  renderAll();
  updateDownloadBtn();
  if (Object.keys(state.outputs).length) setStatus("Hasil generate sebelumnya dimuat dari browser.", "");
}

init();