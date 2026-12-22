/* =====================================================================
   PROPOGEN AI — SUPER APP GENERATOR PROPOSAL MASYARAKAT & BISNIS
   Pure HTML, CSS & Vanilla JavaScript (Siap Host di GitHub Pages)
   ===================================================================== */

const STORAGE_KEYS = {
  docs: "propogen_superapp_docs_v2",
  settings: "propogen_superapp_settings_v2",
  branding: "propogen_superapp_branding_v2",
  theme: "propogen_superapp_theme_v2"
};

const DEFAULT_BRANDING = {
  name: "PropoGen AI",
  tagline: "Generator Proposal Masyarakat & Bisnis",
  logoData: ""
};

const DEFAULT_SETTINGS = {
  apiKey: "",
  model: "gemini-2.5-flash"
};

const CATEGORY_LABELS = {
  bantuan_banjar: "Bantuan Alat Banjar / Dusun",
  peternakan: "Peternakan",
  pertanian: "Pertanian & Alsintan",
  perikanan: "Perikanan",
  umkm: "UMKM / Ekonomi Kreatif",
  sarana_ibadah: "Sarana Ibadah",
  kesenian_budaya: "Kesenian & Budaya",
  infrastruktur: "Infrastruktur / Jalan & Air",
  kepemudaan: "Kepemudaan / Olahraga",
  kesehatan: "Kesehatan / Posyandu"
};

let documents = [];
let activeId = null;
let appSettings = { ...DEFAULT_SETTINGS };
let appBranding = { ...DEFAULT_BRANDING };
let currentZoom = 0.85;
let searchQuery = "";

// ================= HELPERS =================
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function terbilang(angka) {
  const n = Math.floor(Math.abs(Number(angka) || 0));
  const huruf = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];
  if (n === 0) return "Nol";
  if (n < 12) return huruf[n];
  if (n < 20) return terbilang(n - 10) + " Belas";
  if (n < 100) return terbilang(Math.floor(n / 10)) + " Puluh" + (n % 10 ? " " + terbilang(n % 10) : "");
  if (n < 200) return "Seratus" + (n - 100 ? " " + terbilang(n - 100) : "");
  if (n < 1000) return terbilang(Math.floor(n / 100)) + " Ratus" + (n % 100 ? " " + terbilang(n % 100) : "");
  if (n < 2000) return "Seribu" + (n - 1000 ? " " + terbilang(n - 1000) : "");
  if (n < 1000000) return terbilang(Math.floor(n / 1000)) + " Ribu" + (n % 1000 ? " " + terbilang(n % 1000) : "");
  if (n < 1000000000) return terbilang(Math.floor(n / 1000000)) + " Juta" + (n % 1000000 ? " " + terbilang(n % 1000000) : "");
  if (n < 1000000000000) return terbilang(Math.floor(n / 1000000000)) + " Miliar" + (n % 1000000000 ? " " + terbilang(n % 1000000000) : "");
  return terbilang(Math.floor(n / 1000000000000)) + " Triliun" + (n % 1000000000000 ? " " + terbilang(n % 1000000000000) : "");
}

function getTerbilangRupiah(num) {
  return `${terbilang(num)} Rupiah`.replace(/\s+/g, " ").trim();
}

function textToOl(text) {
  const lines = String(text || "").split("\n").map(s => s.trim()).filter(Boolean);
  if (!lines.length) return "<p>-</p>";
  return `<ol class="doc-list-ol">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join("")}</ol>`;
}

function showToast(msg, type = "") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast" + (type ? " " + type : "");
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function showLoading(title, subtitle) {
  document.getElementById("loadingTitle").textContent = title || "AI Sedang Menyusun Proposal...";
  document.getElementById("loadingSubtitle").textContent = subtitle || "Mohon tunggu beberapa detik...";
  document.getElementById("aiLoadingOverlay").classList.remove("hidden");
}

function hideLoading() {
  document.getElementById("aiLoadingOverlay").classList.add("hidden");
}

// ================= DEFAULT DOCUMENT FACTORY =================
function createDefaultDoc(overrides = {}) {
  return {
    id: "doc_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    kategori: "bantuan_banjar",
    judul: "PROPOSAL PERMOHONAN BANTUAN SARANA TENDA DAN KURSI BANJAR DUSUN",
    subJudul: "Peningkatan Fasilitas Kegiatan Sosial, Adat, dan Kemasyarakatan",
    tahunAnggaran: "2026",
    kotaTanggal: "Bayan, 22 Desember 2026",
    namaLembaga: "Pengurus Banjar Adat / Dusun Karang Bajo",
    alamatKop: "Dusun Karang Bajo, Desa Karang Bajo, Kec. Bayan, Kab. Lombok Utara, NTB 83354",
    telepon: "0819-0000-0000",
    email: "sekretariat@banjarcontoh.id",
    logoData: "",

    nomorSurat: "001/BAD/XII/2026",
    lampiranSurat: "1 (satu) berkas",
    halSurat: "Permohonan Bantuan Pengadaan Tenda dan Kursi Banjar",
    tujuanSurat: "Kepala Dinas Sosial / Pemberdayaan Masyarakat Desa\nKabupaten Lombok Utara\ndi – Tanjung",
    isiSurat: "Dengan hormat,\nSehubungan dengan meningkatnya intensitas kegiatan sosial, adat, dan kemasyarakatan yang dilaksanakan oleh warga kami, bersama ini kami mengajukan permohonan bantuan pengadaan tenda dan kursi banjar guna mendukung kelancaran berbagai kegiatan tersebut.\n\nSaat ini keterbatasan sarana penunjang menjadi kendala utama bagi 150 Kepala Keluarga (KK) di wilayah kami. Adapun total anggaran yang dibutuhkan sebesar {{TOTAL_RAB}} ({{TERBILANG_RAB}}).\n\nSebagai bahan pertimbangan, bersama ini kami lampirkan rincian proposal dan Rencana Anggaran Biaya (RAB). Atas perhatian dan bantuan Bapak/Ibu, kami ucapkan terima kasih.",

    latarBelakang: "Kehidupan bermasyarakat di pedesaan tidak terlepas dari berbagai kegiatan sosial, keagamaan, adat istiadat, maupun musyawarah warga yang memerlukan fasilitas tempat berkumpul yang layak dan memadai.\n\nSelama ini, setiap kali terdapat acara hajatan warga, gotong royong, maupun pertemuan dusun, masyarakat masih harus menyewa tenda dan kursi dari luar dengan biaya yang cukup memberatkan.\n\nDengan jumlah warga mencapai 150 KK, keberadaan inventaris tenda dan kursi milik banjar/dusun sendiri menjadi kebutuhan mendesak agar kegiatan kemasyarakatan dapat berjalan lebih lancar, tertib, dan hemat biaya.",
    tujuan: "Menyediakan sarana tenda dan kursi inventaris yang memadai bagi masyarakat.\nMeringankan beban biaya warga dalam pelaksanaan kegiatan sosial dan adat.\nMeningkatkan semangat kebersamaan, gotong royong, dan kemandirian dusun.",
    manfaat: "Tersedianya fasilitas berkumpul yang nyaman bagi 150 KK warga dusun.\nMenghemat pengeluaran kas warga dari biaya sewa perlengkapan acara.\nMeningkatkan efisiensi pelaksanaan musyawarah dan kegiatan desa.",
    jenisKegiatan: "Pengadaan Tenda Terop & Kursi Plastik Banjar",
    waktuPelaksanaan: "Triwulan I Tahun 2027 (menyesuaikan pencairan)",
    lokasiPelaksanaan: "Balai Banjar / Dusun Karang Bajo, Kec. Bayan",
    sasaranPelaksanaan: "150 Kepala Keluarga (KK) Warga Dusun",
    penutup: "Demikian proposal permohonan bantuan ini kami susun dengan sebenar-benarnya sebagai bahan pertimbangan. Besar harapan kami agar permohonan ini dapat dikabulkan demi mendukung kemajuan dan kebersamaan masyarakat di wilayah kami. Atas perhatian dan dukungannya, kami sampaikan terima kasih.",

    judulRab: "Rencana Anggaran Biaya (RAB) Pengadaan Tenda & Kursi",
    rab: [
      { uraian: "Tenda Terop Rangka Besi Galvanis (4x6 m)", vol: 2, satuan: "Unit", harga: 4500000 },
      { uraian: "Terpal Tenda Bahan Tebal Anti Air", vol: 2, satuan: "Lembar", harga: 750000 },
      { uraian: "Kursi Plastik Kokoh (Standar Acara)", vol: 100, satuan: "Buah", harga: 45000 }
    ],

    pengurusPelindung: "Kepala Desa Karang Bajo",
    ketua: "Nama Ketua",
    sekretaris: "Nama Sekretaris",
    bendahara: "Nama Bendahara",
    pengurusSeksi: "Seksi Peralatan & Logistik: Anggota 1, Anggota 2\nSeksi Humas & Dokumentasi: Anggota 3, Anggota 4",
    ttdData: "",

    daftarLampiran: "Fotokopi KTP Ketua, Sekretaris, dan Bendahara\nSurat Keterangan Domisili Kelompok/Banjar dari Desa\nDaftar Hadir & Berita Acara Musyawarah Warga\nFotokopi Buku Rekening Kelompok/Banjar\nFoto Kondisi Eksisting Lokasi Penyimpanan",
    lampiranImages: [],

    customPreviewHtml: "",
    ...overrides
  };
}

// ================= STORAGE LOAD/SAVE =================
function loadAllData() {
  try {
    appBranding = { ...DEFAULT_BRANDING, ...(JSON.parse(localStorage.getItem(STORAGE_KEYS.branding)) || {}) };
  } catch { appBranding = { ...DEFAULT_BRANDING }; }

  try {
    appSettings = { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(STORAGE_KEYS.settings)) || {}) };
  } catch { appSettings = { ...DEFAULT_SETTINGS }; }

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("btnThemeToggle").textContent = savedTheme === "dark" ? "☀️" : "🌙";

  try {
    documents = JSON.parse(localStorage.getItem(STORAGE_KEYS.docs)) || [];
  } catch { documents = []; }

  if (!Array.isArray(documents) || documents.length === 0) {
    documents = [createDefaultDoc()];
    saveDocs();
  }
  activeId = documents[0].id;
}

function saveDocs() {
  const status = document.getElementById("saveStatus");
  try {
    localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(documents));
    if (status) status.textContent = "● Tersimpan otomatis";
  } catch {
    if (status) status.textContent = "● Memori penuh (kompres gambar)";
    showToast("Penyimpanan browser penuh. Kurangi ukuran gambar lampiran.", "error");
  }
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(appSettings));
}

function saveBranding() {
  localStorage.setItem(STORAGE_KEYS.branding, JSON.stringify(appBranding));
}

function getActiveDoc() {
  return documents.find(d => d.id === activeId) || documents[0];
}

// ================= APPLY BRANDING =================
function applyBranding() {
  const name = appBranding.name || DEFAULT_BRANDING.name;
  const tagline = appBranding.tagline || DEFAULT_BRANDING.tagline;

  document.getElementById("appBrandName").textContent = name;
  document.getElementById("appBrandTagline").textContent = tagline;
  document.getElementById("pageTitle").textContent = `${name} — ${tagline}`;

  const logoBox = document.getElementById("appLogoContainer");
  const prevBox = document.getElementById("brandingLogoPreview");
  if (appBranding.logoData) {
    const imgHtml = `<img src="${appBranding.logoData}" alt="Logo" />`;
    logoBox.innerHTML = imgHtml;
    if (prevBox) prevBox.innerHTML = imgHtml;
  } else {
    const letter = escapeHtml(name.trim().charAt(0).toUpperCase() || "P");
    const fallback = `<span class="app-logo-fallback">${letter}</span>`;
    logoBox.innerHTML = fallback;
    if (prevBox) prevBox.innerHTML = fallback;
  }

  const namePrev = document.getElementById("brandingNamePreview");
  const tagPrev = document.getElementById("brandingTaglinePreview");
  if (namePrev) namePrev.textContent = name;
  if (tagPrev) tagPrev.textContent = tagline;

  document.getElementById("activeModelChip").textContent = appSettings.model || DEFAULT_SETTINGS.model;
}

// ================= RENDER SIDEBAR =================
function renderDocList() {
  const list = document.getElementById("docList");
  const q = searchQuery.trim().toLowerCase();
  const filtered = documents.filter(d =>
    (d.judul || "").toLowerCase().includes(q) ||
    (CATEGORY_LABELS[d.kategori] || "").toLowerCase().includes(q) ||
    (d.namaLembaga || "").toLowerCase().includes(q)
  );

  document.getElementById("draftCount").textContent = documents.length;
  list.innerHTML = "";

  filtered.forEach(doc => {
    const li = document.createElement("li");
    li.className = "doc-item" + (doc.id === activeId ? " active" : "");

    const info = document.createElement("div");
    info.className = "doc-item-info";
    info.innerHTML = `
      <div class="doc-item-title">${escapeHtml(doc.judul || "Proposal Tanpa Judul")}</div>
      <div class="doc-item-sub">${escapeHtml(CATEGORY_LABELS[doc.kategori] || doc.kategori)}</div>
    `;
    info.onclick = () => {
      activeId = doc.id;
      renderAll();
    };

    const delBtn = document.createElement("button");
    delBtn.className = "btn-del-doc";
    delBtn.textContent = "×";
    delBtn.title = "Hapus draft";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      if (documents.length === 1) return showToast("Minimal harus ada 1 draft proposal.", "error");
      if (confirm(`Hapus draft "${doc.judul}"?`)) {
        documents = documents.filter(d => d.id !== doc.id);
        if (activeId === doc.id) activeId = documents[0].id;
        saveDocs();
        renderAll();
        showToast("Draft dihapus.");
      }
    };

    li.append(info, delBtn);
    list.appendChild(li);
  });
}

// ================= RENDER FORM =================
const FORM_FIELDS = [
  "kategori", "judul", "subJudul", "tahunAnggaran", "kotaTanggal",
  "namaLembaga", "alamatKop", "telepon", "email",
  "nomorSurat", "lampiranSurat", "halSurat", "tujuanSurat", "isiSurat",
  "latarBelakang", "tujuan", "manfaat",
  "jenisKegiatan", "waktuPelaksanaan", "lokasiPelaksanaan", "sasaranPelaksanaan", "penutup",
  "judulRab", "pengurusPelindung", "ketua", "sekretaris", "bendahara", "pengurusSeksi",
  "daftarLampiran"
];

function renderForm() {
  const doc = getActiveDoc();
  FORM_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = doc[id] || "";
  });

  document.getElementById("activeCategoryBadge").textContent = CATEGORY_LABELS[doc.kategori] || "Proposal";
  document.getElementById("btnRemoveDocLogo").classList.toggle("hidden", !doc.logoData);
  document.getElementById("btnRemoveTtd").classList.toggle("hidden", !doc.ttdData);

  renderRabEditor(doc);
  renderLampiranMini(doc);
}

function calculateRabTotal(doc) {
  return (doc.rab || []).reduce((sum, item) => sum + ((Number(item.vol) || 0) * (Number(item.harga) || 0)), 0);
}

function renderRabEditor(doc) {
  const container = document.getElementById("rabEditorList");
  container.innerHTML = "";

  (doc.rab || []).forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "rab-row";

    const inpUraian = document.createElement("input");
    inpUraian.type = "text";
    inpUraian.placeholder = "Uraian item";
    inpUraian.value = item.uraian || "";
    inpUraian.oninput = (e) => {
      item.uraian = e.target.value;
      doc.customPreviewHtml = "";
      saveDocs();
      updateRabTotalsUI(doc);
      renderPreview(false);
    };

    const inpVol = document.createElement("input");
    inpVol.type = "number";
    inpVol.min = "0";
    inpVol.value = item.vol ?? 1;
    inpVol.oninput = (e) => {
      item.vol = Number(e.target.value);
      doc.customPreviewHtml = "";
      saveDocs();
      updateRabTotalsUI(doc);
      renderPreview(false);
    };

    const inpSatuan = document.createElement("input");
    inpSatuan.type = "text";
    inpSatuan.placeholder = "Unit";
    inpSatuan.value = item.satuan || "";
    inpSatuan.oninput = (e) => {
      item.satuan = e.target.value;
      doc.customPreviewHtml = "";
      saveDocs();
      renderPreview(false);
    };

    const inpHarga = document.createElement("input");
    inpHarga.type = "number";
    inpHarga.min = "0";
    inpHarga.value = item.harga ?? 0;
    inpHarga.oninput = (e) => {
      item.harga = Number(e.target.value);
      doc.customPreviewHtml = "";
      saveDocs();
      updateRabTotalsUI(doc);
      renderPreview(false);
    };

    const btnDel = document.createElement("button");
    btnDel.type = "button";
    btnDel.className = "btn-outline-sm btn-danger-text";
    btnDel.textContent = "×";
    btnDel.style.padding = "5px 8px";
    btnDel.onclick = () => {
      doc.rab.splice(idx, 1);
      doc.customPreviewHtml = "";
      saveDocs();
      renderRabEditor(doc);
      renderPreview(false);
    };

    row.append(inpUraian, inpVol, inpSatuan, inpHarga, btnDel);
    container.appendChild(row);
  });

  updateRabTotalsUI(doc);
}

function updateRabTotalsUI(doc) {
  const total = calculateRabTotal(doc);
  document.getElementById("totalRabDisplay").textContent = formatRupiah(total);
  document.getElementById("terbilangDisplay").textContent = getTerbilangRupiah(total);
}

function renderLampiranMini(doc) {
  const grid = document.getElementById("lampiranMiniGrid");
  grid.innerHTML = "";
  (doc.lampiranImages || []).forEach((img, idx) => {
    const item = document.createElement("div");
    item.className = "lampiran-mini-item";
    item.innerHTML = `<img src="${img.data}" alt="${escapeHtml(img.name)}" />`;
    const del = document.createElement("button");
    del.type = "button";
    del.className = "lampiran-mini-del";
    del.textContent = "×";
    del.onclick = () => {
      doc.lampiranImages.splice(idx, 1);
      doc.customPreviewHtml = "";
      saveDocs();
      renderLampiranMini(doc);
      renderPreview(false);
    };
    item.appendChild(del);
    grid.appendChild(item);
  });
}

// ================= BUILD EDITABLE BLOCKS & A4 PREVIEW =================
function blockWrap(innerHtml, extraClass = "") {
  return `
    <div class="editable-block ${extraClass}">
      <button type="button" class="block-del-btn" contenteditable="false" title="Hapus / sembunyikan bagian ini">×</button>
      <div contenteditable="true" spellcheck="false">${innerHtml}</div>
    </div>
  `;
}

function kopHtml(doc) {
  return blockWrap(`
    <div class="kop-surat">
      ${doc.logoData ? `<img src="${doc.logoData}" class="kop-logo" alt="Logo" />` : ""}
      <div class="kop-text">
        <h1>${escapeHtml(doc.namaLembaga)}</h1>
        <p>${escapeHtml(doc.alamatKop)}</p>
        ${(doc.telepon || doc.email) ? `<p>Telp: ${escapeHtml(doc.telepon || "-")} | Email: ${escapeHtml(doc.email || "-")}</p>` : ""}
      </div>
    </div>
  `);
}

function buildFreshPreviewHtml(doc) {
  const totalRab = calculateRabTotal(doc);
  const terbilangStr = getTerbilangRupiah(totalRab);

  const isiSuratFinal = String(doc.isiSurat || "")
    .replace(/\{\{TOTAL_RAB\}\}/g, formatRupiah(totalRab))
    .replace(/\{\{TERBILANG_RAB\}\}/g, terbilangStr);

  const rabRows = (doc.rab || []).map((item, i) => {
    const sub = (Number(item.vol) || 0) * (Number(item.harga) || 0);
    return `
      <tr>
        <td style="text-align:center;">${i + 1}</td>
        <td>${escapeHtml(item.uraian)}</td>
        <td style="text-align:center;">${Number(item.vol) || 0} ${escapeHtml(item.satuan || "")}</td>
        <td style="text-align:right;">${formatRupiah(item.harga)}</td>
        <td style="text-align:right;">${formatRupiah(sub)}</td>
      </tr>
    `;
  }).join("");

  const lampiranImgPages = (doc.lampiranImages || []).map(img => `
    <div class="a4-page">
      ${blockWrap(`<div class="section-title">${escapeHtml(img.name.replace(/\.[^/.]+$/, ""))}</div>`)}
      ${blockWrap(`<img src="${img.data}" class="lampiran-img-full" alt="${escapeHtml(img.name)}" />`)}
    </div>
  `).join("");

  return `
    <!-- HALAMAN 1: COVER -->
    <div class="a4-page cover-page">
      ${blockWrap(`
        <div class="cover-title">${escapeHtml(doc.judul).replace(/\n/g, "<br>")}</div>
        <div class="cover-subtitle">${escapeHtml(doc.subJudul)}</div>
        <div class="cover-year">TAHUN ANGGARAN ${escapeHtml(doc.tahunAnggaran)}</div>
      `)}

      ${doc.logoData ? blockWrap(`<img src="${doc.logoData}" class="cover-logo" alt="Logo" />`) : `<div style="height:110px;"></div>`}

      ${blockWrap(`
        <div class="cover-footer">
          <h4>DIAJUKAN OLEH :</h4>
          <table class="doc-table-meta">
            <tr><td style="width:120px;">Kelompok/Lembaga</td><td>: ${escapeHtml(doc.namaLembaga)}</td></tr>
            <tr><td>Alamat</td><td>: ${escapeHtml(doc.alamatKop)}</td></tr>
            <tr><td>Kontak</td><td>: ${escapeHtml(doc.telepon || "-")}</td></tr>
          </table>
        </div>
      `)}
    </div>

    <!-- HALAMAN 2: SURAT PENGANTAR -->
    <div class="a4-page">
      ${kopHtml(doc)}

      ${blockWrap(`
        <table class="doc-table-meta">
          <tr><td style="width:100px;">Nomor</td><td>: ${escapeHtml(doc.nomorSurat)}</td></tr>
          <tr><td>Lampiran</td><td>: ${escapeHtml(doc.lampiranSurat)}</td></tr>
          <tr><td>Hal</td><td>: <strong>${escapeHtml(doc.halSurat)}</strong></td></tr>
        </table>
      `)}

      ${blockWrap(`
        <div style="margin: 14px 0;">
          <p>Kepada Yth.</p>
          <p class="justify-text" style="text-align:left;">${escapeHtml(doc.tujuanSurat)}</p>
        </div>
      `)}

      ${blockWrap(`<p class="justify-text">${escapeHtml(isiSuratFinal)}</p>`)}

      ${blockWrap(`
        <div class="ttd-single">
          <p>${escapeHtml(doc.kotaTanggal)}</p>
          <p>Ketua,</p>
          <div class="ttd-space">${doc.ttdData ? `<img src="${doc.ttdData}" class="ttd-img" alt="TTD" />` : ""}</div>
          <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
        </div>
      `)}
    </div>

    <!-- HALAMAN 3: ISI PROPOSAL -->
    <div class="a4-page">
      ${kopHtml(doc)}

      ${blockWrap(`
        <div class="sub-heading">I. LATAR BELAKANG</div>
        <p class="justify-text">${escapeHtml(doc.latarBelakang)}</p>
      `)}

      ${blockWrap(`
        <div class="sub-heading">II. MAKSUD DAN TUJUAN</div>
        ${textToOl(doc.tujuan)}
      `)}

      ${blockWrap(`
        <div class="sub-heading">III. MANFAAT YANG DIHARAPKAN</div>
        ${textToOl(doc.manfaat)}
      `)}

      ${blockWrap(`
        <div class="sub-heading">IV. RENCANA PELAKSANAAN</div>
        <table class="doc-table-meta">
          <tr><td style="width:180px;">Jenis Kegiatan</td><td>: ${escapeHtml(doc.jenisKegiatan)}</td></tr>
          <tr><td>Waktu Pelaksanaan</td><td>: ${escapeHtml(doc.waktuPelaksanaan)}</td></tr>
          <tr><td>Lokasi</td><td>: ${escapeHtml(doc.lokasiPelaksanaan)}</td></tr>
          <tr><td>Sasaran Penerima</td><td>: ${escapeHtml(doc.sasaranPelaksanaan)}</td></tr>
        </table>
      `)}
    </div>

    <!-- HALAMAN 4: RAB & PENUTUP -->
    <div class="a4-page">
      ${kopHtml(doc)}

      ${blockWrap(`
        <div class="sub-heading">V. ${escapeHtml(doc.judulRab).toUpperCase()}</div>
        <table class="rab-table">
          <thead>
            <tr>
              <th style="width:6%;">No</th>
              <th style="width:40%;">Uraian Kebutuhan</th>
              <th style="width:16%;">Vol & Satuan</th>
              <th style="width:19%;">Harga Satuan</th>
              <th style="width:19%;">Jumlah</th>
            </tr>
          </thead>
          <tbody>${rabRows}</tbody>
          <tfoot>
            <tr>
              <th colspan="4" style="text-align:right;">GRAND TOTAL</th>
              <th style="text-align:right;">${formatRupiah(totalRab)}</th>
            </tr>
          </tfoot>
        </table>
        <p class="terbilang-doc">Terbilang: "${escapeHtml(terbilangStr)}"</p>
      `)}

      ${blockWrap(`
        <div class="sub-heading">VI. SUSUNAN PENGURUS / PANITIA</div>
        <table class="doc-table-meta">
          <tr><td style="width:160px;">Pelindung</td><td>: ${escapeHtml(doc.pengurusPelindung)}</td></tr>
          <tr><td>Ketua</td><td>: ${escapeHtml(doc.ketua)}</td></tr>
          <tr><td>Sekretaris</td><td>: ${escapeHtml(doc.sekretaris)}</td></tr>
          <tr><td>Bendahara</td><td>: ${escapeHtml(doc.bendahara)}</td></tr>
        </table>
        <div class="justify-text" style="margin-top:6px;">${escapeHtml(doc.pengurusSeksi)}</div>
      `)}

      ${blockWrap(`
        <div class="sub-heading">VII. PENUTUP</div>
        <p class="justify-text">${escapeHtml(doc.penutup)}</p>
      `)}

      ${blockWrap(`
        <div class="ttd-double">
          <div class="ttd-col">
            <p>Mengetahui,<br>Sekretaris,</p>
            <div class="ttd-space"></div>
            <p class="ttd-name">${escapeHtml(doc.sekretaris)}</p>
          </div>
          <div class="ttd-col">
            <p>${escapeHtml(doc.kotaTanggal)}<br>Ketua,</p>
            <div class="ttd-space">${doc.ttdData ? `<img src="${doc.ttdData}" class="ttd-img" alt="TTD" />` : ""}</div>
            <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
          </div>
        </div>
      `)}
    </div>

    <!-- HALAMAN 5: DAFTAR LAMPIRAN -->
    <div class="a4-page">
      ${kopHtml(doc)}
      ${blockWrap(`
        <div class="section-title">DAFTAR LAMPIRAN</div>
        ${textToOl(doc.daftarLampiran)}
      `)}
    </div>

    ${lampiranImgPages}
  `;
}

function renderPreview(useCustomIfAvailable = true) {
  const doc = getActiveDoc();
  const container = document.getElementById("proposalDocument");
  if (useCustomIfAvailable && doc.customPreviewHtml) {
    container.innerHTML = doc.customPreviewHtml;
  } else {
    container.innerHTML = buildFreshPreviewHtml(doc);
  }
}

function renderAll() {
  applyBranding();
  renderDocList();
  renderForm();
  renderPreview(true);
}

// ================= DIRECT INLINE EDIT & DELETE BLOCK LISTENER =================
const proposalContainer = document.getElementById("proposalDocument");

proposalContainer.addEventListener("input", () => {
  const doc = getActiveDoc();
  doc.customPreviewHtml = proposalContainer.innerHTML;
  saveDocs();
});

proposalContainer.addEventListener("click", (e) => {
  const delBtn = e.target.closest(".block-del-btn");
  if (!delBtn) return;
  const block = delBtn.closest(".editable-block");
  if (block) {
    block.remove();
    const doc = getActiveDoc();
    doc.customPreviewHtml = proposalContainer.innerHTML;
    saveDocs();
    showToast("Bagian dokumen disembunyikan.");
  }
});

// ================= FORM LISTENERS =================
FORM_FIELDS.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("input", (e) => {
    const doc = getActiveDoc();
    doc[id] = e.target.value;
    doc.customPreviewHtml = "";
    saveDocs();
    if (id === "judul" || id === "kategori" || id === "namaLembaga") renderDocList();
    if (id === "kategori") {
      document.getElementById("activeCategoryBadge").textContent = CATEGORY_LABELS[doc.kategori] || "Proposal";
    }
    renderPreview(false);
  });
});

// Upload Logo Dokumen
document.getElementById("docLogoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const doc = getActiveDoc();
    doc.logoData = reader.result;
    doc.customPreviewHtml = "";
    saveDocs();
    document.getElementById("btnRemoveDocLogo").classList.remove("hidden");
    renderPreview(false);
    showToast("Logo dokumen berhasil dipasang.", "success");
  };
  reader.readAsDataURL(file);
});

document.getElementById("btnRemoveDocLogo").addEventListener("click", () => {
  const doc = getActiveDoc();
  doc.logoData = "";
  doc.customPreviewHtml = "";
  saveDocs();
  document.getElementById("docLogoInput").value = "";
  document.getElementById("btnRemoveDocLogo").classList.add("hidden");
  renderPreview(false);
});

// Upload TTD
document.getElementById("ttdImgInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const doc = getActiveDoc();
    doc.ttdData = reader.result;
    doc.customPreviewHtml = "";
    saveDocs();
    document.getElementById("btnRemoveTtd").classList.remove("hidden");
    renderPreview(false);
    showToast("Tanda tangan berhasil dipasang.", "success");
  };
  reader.readAsDataURL(file);
});

document.getElementById("btnRemoveTtd").addEventListener("click", () => {
  const doc = getActiveDoc();
  doc.ttdData = "";
  doc.customPreviewHtml = "";
  saveDocs();
  document.getElementById("ttdImgInput").value = "";
  document.getElementById("btnRemoveTtd").classList.add("hidden");
  renderPreview(false);
});

// Upload Lampiran Images
document.getElementById("lampiranImgInput").addEventListener("change", (e) => {
  const files = Array.from(e.target.files);
  const doc = getActiveDoc();
  if (!doc.lampiranImages) doc.lampiranImages = [];
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      doc.lampiranImages.push({ name: file.name, data: reader.result });
      doc.customPreviewHtml = "";
      saveDocs();
      renderLampiranMini(doc);
      renderPreview(false);
    };
    reader.readAsDataURL(file);
  });
  e.target.value = "";
});

// ================= TAB NAVIGASI EDITOR =================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ================= SIDEBAR, THEME & ZOOM =================
document.getElementById("btnToggleSidebar").addEventListener("click", () => {
  document.getElementById("workspace").classList.toggle("sidebar-collapsed");
});

document.getElementById("searchDraftInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderDocList();
});

document.getElementById("btnThemeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
  document.getElementById("btnThemeToggle").textContent = next === "dark" ? "☀️" : "🌙";
});

function applyZoom() {
  document.getElementById("previewZoomContainer").style.transform = `scale(${currentZoom})`;
  document.getElementById("zoomLevelText").textContent = `${Math.round(currentZoom * 100)}%`;
}
document.getElementById("btnZoomIn").addEventListener("click", () => {
  currentZoom = Math.min(1.3, +(currentZoom + 0.1).toFixed(2));
  applyZoom();
});
document.getElementById("btnZoomOut").addEventListener("click", () => {
  currentZoom = Math.max(0.5, +(currentZoom - 0.1).toFixed(2));
  applyZoom();
});
applyZoom();

// ================= CRUD DRAF & BACKUP =================
document.getElementById("btnNewDoc").addEventListener("click", () => {
  const doc = createDefaultDoc({ judul: "PROPOSAL BARU " + (documents.length + 1) });
  documents.unshift(doc);
  activeId = doc.id;
  saveDocs();
  renderAll();
  showToast("Draft baru dibuat.", "success");
});

document.getElementById("btnDuplicateDoc").addEventListener("click", () => {
  const copy = JSON.parse(JSON.stringify(getActiveDoc()));
  copy.id = "doc_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  copy.judul = (copy.judul || "Proposal") + " (Salinan)";
  documents.unshift(copy);
  activeId = copy.id;
  saveDocs();
  renderAll();
  showToast("Draft berhasil diduplikat.", "success");
});

document.getElementById("btnAddRab").addEventListener("click", () => {
  const doc = getActiveDoc();
  doc.rab.push({ uraian: "", vol: 1, satuan: "Unit", harga: 0 });
  doc.customPreviewHtml = "";
  saveDocs();
  renderRabEditor(doc);
  renderPreview(false);
});

document.getElementById("btnResetPreview").addEventListener("click", () => {
  if (!confirm("Kembalikan preview A4 ke data asli form/AI? Semua edit manual di kertas akan direset.")) return;
  const doc = getActiveDoc();
  doc.customPreviewHtml = "";
  saveDocs();
  renderPreview(false);
  showToast("Preview dikembalikan ke data form.");
});

document.getElementById("btnExportJson").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(documents, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "backup-proposal-superapp.json";
  a.click();
  showToast("Backup JSON diunduh.", "success");
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed) && parsed.length > 0) {
        documents = parsed;
        activeId = documents[0].id;
        saveDocs();
        renderAll();
        showToast("Arsip JSON berhasil dimuat!", "success");
      } else {
        showToast("Format JSON tidak valid.", "error");
      }
    } catch {
      showToast("Gagal membaca file JSON.", "error");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// ================= PRINT & EXPORT WORD (.DOC) RAPI =================
document.getElementById("btnPrintPdf").addEventListener("click", () => window.print());

document.getElementById("btnExportDoc").addEventListener("click", () => {
  const doc = getActiveDoc();
  const clone = document.getElementById("proposalDocument").cloneNode(true);

  // 1. Bersihkan elemen editor agar tidak ikut ke Word
  clone.querySelectorAll(".block-del-btn").forEach(el => el.remove());
  clone.querySelectorAll("[contenteditable]").forEach(el => el.removeAttribute("contenteditable"));
  clone.querySelectorAll(".editable-block").forEach(el => el.classList.remove("editable-block"));

  // 2. Ubah setiap halaman .a4-page agar dipisah dengan Page Break resmi Microsoft Word
  const pages = Array.from(clone.querySelectorAll(".a4-page"));
  const pagesHtml = pages.map((page, index) => {
    // Pastikan Cover rata tengah di Word
    if (page.classList.contains("cover-page")) {
      page.style.textAlign = "center";
      const footer = page.querySelector(".cover-footer");
      if (footer) {
        footer.style.margin = "40pt auto 0 auto";
        footer.style.width = "80%";
      }
    }

    // Pastikan blok tanda tangan tunggal rata kanan di Word
    page.querySelectorAll(".ttd-single").forEach(ttd => {
      ttd.style.marginLeft = "300pt";
      ttd.style.textAlign = "center";
    });

    const breakTag = index < pages.length - 1
      ? `<br clear="all" style="page-break-before:always; mso-break-type:section-break;" />`
      : "";

    return `<div>${page.innerHTML}</div>${breakTag}`;
  }).join("");

  // 3. XML + CSS khusus Microsoft Word (A4 + Print View + Margin Dinas)
  const wordHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>${escapeHtml(doc.judul)}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page WordSection1 {
          size: 210mm 297mm;
          margin: 20mm 20mm 20mm 20mm;
          mso-header-margin: 10mm;
          mso-footer-margin: 10mm;
        }
        div.WordSection1 { page: WordSection1; }
        body {
          font-family: "Times New Roman", Times, serif;
          font-size: 12pt;
          line-height: 1.5;
          color: #000000;
        }
        p { margin: 0 0 8pt 0; }
        .cover-title { font-size: 18pt; font-weight: bold; text-align: center; text-transform: uppercase; margin-top: 40pt; }
        .cover-subtitle { font-size: 13pt; font-weight: bold; text-align: center; margin-top: 10pt; }
        .cover-year { font-size: 13pt; font-weight: bold; text-align: center; margin-top: 12pt; margin-bottom: 40pt; }
        .cover-logo { width: 120pt; height: auto; display: block; margin: 20pt auto; }
        .kop-surat { border-bottom: 3px double #000; text-align: center; padding-bottom: 6pt; margin-bottom: 14pt; }
        .kop-text h1 { font-size: 14pt; font-weight: bold; text-transform: uppercase; margin: 0; }
        .kop-text p { font-size: 10pt; margin: 2pt 0; }
        .section-title { font-size: 13pt; font-weight: bold; text-align: center; text-transform: uppercase; margin: 12pt 0; }
        .sub-heading { font-size: 12pt; font-weight: bold; margin-top: 12pt; margin-bottom: 4pt; }
        .justify-text { text-align: justify; }
        table { border-collapse: collapse; width: 100%; }
        .doc-table-meta td { border: none; padding: 2pt 4pt; vertical-align: top; }
        .rab-table th, .rab-table td { border: 1px solid #000000; padding: 5pt; font-size: 10.5pt; }
        .rab-table th { background-color: #f1f5f9; text-align: center; }
        .terbilang-doc { font-style: italic; margin-top: 6pt; }
        .ttd-space { height: 50pt; }
        .ttd-name { font-weight: bold; text-decoration: underline; }
        .lampiran-img-full { max-width: 100%; height: auto; display: block; margin: 10pt auto; }
      </style>
    </head>
    <body>
      <div class="WordSection1">${pagesHtml}</div>
    </body>
    </html>
  `;

  const blob = new Blob(["\ufeff", wordHtml], { type: "application/msword" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const safeName = (doc.judul || "proposal").replace(/[^a-zA-Z0-9\s-]/g, "").trim().replace(/\s+/g, "_");
  a.download = `${safeName}.doc`;
  a.click();
  showToast("File Word (.doc) rapi berhasil diunduh!", "success");
});

// ================= MODAL PENGATURAN (API KEY & BRANDING) =================
const settingsModal = document.getElementById("settingsModal");
let tempLogoData = "";

function openSettingsModal(defaultTab = "mtab-ai") {
  document.getElementById("apiKeyInput").value = appSettings.apiKey || "";
  document.getElementById("aiModelSelect").value = appSettings.model || DEFAULT_SETTINGS.model;
  document.getElementById("brandingNameInput").value = appBranding.name || DEFAULT_BRANDING.name;
  document.getElementById("brandingTaglineInput").value = appBranding.tagline || DEFAULT_BRANDING.tagline;
  tempLogoData = appBranding.logoData || "";

  document.querySelectorAll(".modal-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.mtab === defaultTab));
  document.querySelectorAll(".modal-pane").forEach(p => p.classList.toggle("active", p.id === defaultTab));
  settingsModal.classList.remove("hidden");
}

document.getElementById("btnOpenSettings").addEventListener("click", () => openSettingsModal("mtab-ai"));
document.getElementById("headerBrandBtn").addEventListener("click", () => openSettingsModal("mtab-branding"));
document.getElementById("btnBrandingShortcut").addEventListener("click", () => openSettingsModal("mtab-branding"));

document.getElementById("btnCloseSettings").addEventListener("click", () => settingsModal.classList.add("hidden"));
document.getElementById("btnCancelSettings").addEventListener("click", () => settingsModal.classList.add("hidden"));

document.querySelectorAll(".modal-tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".modal-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".modal-pane").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.mtab).classList.add("active");
  });
});

document.getElementById("toggleShowApiKey").addEventListener("change", (e) => {
  document.getElementById("apiKeyInput").type = e.target.checked ? "text" : "password";
});

document.getElementById("brandingLogoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    tempLogoData = reader.result;
    document.getElementById("brandingLogoPreview").innerHTML = `<img src="${tempLogoData}" alt="Logo" />`;
  };
  reader.readAsDataURL(file);
});

document.getElementById("brandingNameInput").addEventListener("input", (e) => {
  document.getElementById("brandingNamePreview").textContent = e.target.value || DEFAULT_BRANDING.name;
});
document.getElementById("brandingTaglineInput").addEventListener("input", (e) => {
  document.getElementById("brandingTaglinePreview").textContent = e.target.value || DEFAULT_BRANDING.tagline;
});

document.getElementById("btnSaveSettings").addEventListener("click", () => {
  appSettings.apiKey = document.getElementById("apiKeyInput").value.trim();
  appSettings.model = document.getElementById("aiModelSelect").value;
  appBranding.name = document.getElementById("brandingNameInput").value.trim() || DEFAULT_BRANDING.name;
  appBranding.tagline = document.getElementById("brandingTaglineInput").value.trim() || DEFAULT_BRANDING.tagline;
  appBranding.logoData = tempLogoData;

  saveSettings();
  saveBranding();
  applyBranding();
  settingsModal.classList.add("hidden");
  showToast("Pengaturan & Branding berhasil disimpan!", "success");
});

document.getElementById("btnResetBranding").addEventListener("click", () => {
  appBranding = { ...DEFAULT_BRANDING };
  tempLogoData = "";
  saveBranding();
  document.getElementById("brandingNameInput").value = DEFAULT_BRANDING.name;
  document.getElementById("brandingTaglineInput").value = DEFAULT_BRANDING.tagline;
  document.getElementById("brandingLogoInput").value = "";
  applyBranding();
  showToast("Branding dikembalikan ke default.");
});

// ================= GEMINI AI ENGINE (WITH FALLBACK) =================
async function callGeminiJson(promptText) {
  const apiKey = appSettings.apiKey;
  if (!apiKey) {
    openSettingsModal("mtab-ai");
    throw new Error("Silakan masukkan Gemini API Key di Pengaturan terlebih dahulu.");
  }

  const primaryModel = appSettings.model || "gemini-2.5-flash";
  const modelsToTry = [primaryModel, primaryModel === "gemini-2.5-flash" ? "gemini-3.5-flash-lite" : "gemini-2.5-flash"];

  let lastError = null;
  for (const model of modelsToTry) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);

      const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
      return JSON.parse(raw.replace(/```json|```/g, "").trim());
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error("Gagal menghubungi Gemini API.");
}

// 1-KLIK GENERATE PROPOSAL LENGKAP
document.getElementById("btnGenerateAI").addEventListener("click", async () => {
  const ide = document.getElementById("aiPrompt").value.trim();
  const target = document.getElementById("aiTargetBudget").value.trim();
  const wilayah = document.getElementById("aiWilayah").value.trim();
  const kategori = CATEGORY_LABELS[document.getElementById("kategori").value] || "Bantuan Masyarakat";

  if (!ide) return showToast("Tulis ide singkat proposal Anda terlebih dahulu.", "error");

  showLoading("✨ AI Sedang Menyusun Proposal Lengkap...", "Merancang naskah resmi, tabel RAB realistis, dan struktur pengurus.");

  const prompt = `
Anda adalah konsultan penyusun proposal resmi Indonesia.
Buatkan dokumen proposal LENGKAP untuk kategori "${kategori}".
Ide singkat: "${ide}"
Target Anggaran: ${target ? "Rp " + Number(target).toLocaleString("id-ID") : "Sesuaikan secara realistis"}
Nama Wilayah/Kelompok: "${wilayah || "Masyarakat Desa"}"

Kembalikan HANYA JSON murni valid dengan struktur persis berikut:
{
  "judul": "JUDUL PROPOSAL HURUF BESAR",
  "subJudul": "Sub-judul program",
  "namaLembaga": "Nama Kelompok/Panitia/Banjar",
  "alamatKop": "Alamat lengkap yang realistis",
  "nomorSurat": "001/.../XII/2026",
  "halSurat": "Perihal surat singkat",
  "tujuanSurat": "Kepala Dinas .../Kepala Desa ...\\ndi - Tempat",
  "isiSurat": "3 paragraf surat pengantar formal (gunakan {{TOTAL_RAB}} dan {{TERBILANG_RAB}} di kalimat nominal)",
  "latarBelakang": "3-4 paragraf latar belakang yang kuat dan menyentuh urgensi",
  "tujuan": "Poin tujuan 1\\nPoin tujuan 2\\nPoin tujuan 3\\nPoin tujuan 4",
  "manfaat": "Poin manfaat 1\\nPoin manfaat 2\\nPoin manfaat 3",
  "jenisKegiatan": "Nama jenis kegiatan",
  "waktuPelaksanaan": "Perkiraan waktu",
  "lokasiPelaksanaan": "Lokasi kegiatan",
  "sasaranPelaksanaan": "Sasaran penerima manfaat",
  "judulRab": "Rencana Anggaran Biaya (RAB) ...",
  "rab": [
    { "uraian": "Nama barang/jasa realistis", "vol": 1, "satuan": "Unit", "harga": 1000000 }
  ],
  "pengurusPelindung": "Kepala Desa ...",
  "ketua": "Nama Ketua",
  "sekretaris": "Nama Sekretaris",
  "bendahara": "Nama Bendahara",
  "pengurusSeksi": "Seksi Peralatan: ...\\nSeksi Humas: ...",
  "penutup": "1 paragraf penutup formal",
  "daftarLampiran": "Lampiran 1\\nLampiran 2\\nLampiran 3\\nLampiran 4\\nLampiran 5"
}
Pastikan array "rab" memiliki minimal 5 hingga 8 item realistis sesuai harga pasar Indonesia dan totalnya mendekati target anggaran.`;

  try {
    const hasil = await callGeminiJson(prompt);
    const doc = getActiveDoc();

    Object.keys(hasil).forEach(k => {
      if (k === "rab" && Array.isArray(hasil.rab)) {
        doc.rab = hasil.rab.map(r => ({
          uraian: r.uraian || "Item",
          vol: Number(r.vol) || 1,
          satuan: r.satuan || "Unit",
          harga: Number(r.harga) || 0
        }));
      } else if (doc.hasOwnProperty(k) && hasil[k]) {
        doc[k] = hasil[k];
      }
    });

    doc.customPreviewHtml = "";
    saveDocs();
    renderAll();
    showToast("Proposal lengkap berhasil dibuat AI!", "success");
  } catch (err) {
    showToast("Error AI: " + err.message, "error");
  } finally {
    hideLoading();
  }
});

// REGENERATE PER BAGIAN
document.querySelectorAll(".btn-mini-ai").forEach(btn => {
  btn.addEventListener("click", async () => {
    const section = btn.dataset.regen;
    const doc = getActiveDoc();
    showLoading("✨ AI Memperbaiki Bagian...", `Menyusun ulang bagian ${section}.`);

    const promptMap = {
      cover: `Perbaiki judul proposal agar lebih resmi & kuat berdasarkan: "${doc.judul}". Balas JSON: {"judul":"...","subJudul":"..."}`,
      surat: `Buatkan ulang surat pengantar resmi untuk proposal "${doc.judul}". Balas JSON: {"halSurat":"...","tujuanSurat":"...","isiSurat":"...(gunakan {{TOTAL_RAB}} dan {{TERBILANG_RAB}})"}`,
      latarBelakang: `Tulis ulang 3-4 paragraf Latar Belakang yang kuat dan menyentuh urgensi untuk proposal "${doc.judul}". Balas JSON: {"latarBelakang":"..."}`,
      tujuan: `Buatkan 4-5 poin Maksud dan Tujuan spesifik (pisahkan dengan \\n) untuk "${doc.judul}". Balas JSON: {"tujuan":"..."}`,
      penutup: `Tulis ulang 1 paragraf Penutup resmi yang sopan untuk "${doc.judul}". Balas JSON: {"penutup":"..."}`,
      rab: `Buatkan 6-8 item RAB realistis harga pasar Indonesia untuk "${doc.judul}". Balas JSON: {"rab":[{"uraian":"...","vol":1,"satuan":"Unit","harga":100000}]}`,
      pengurus: `Buatkan contoh Susunan Pengurus untuk "${doc.namaLembaga}". Balas JSON: {"pengurusPelindung":"...","ketua":"...","sekretaris":"...","bendahara":"...","pengurusSeksi":"..."}`
    };

    try {
      const hasil = await callGeminiJson(promptMap[section]);
      Object.keys(hasil).forEach(k => {
        if (k === "rab" && Array.isArray(hasil.rab)) {
          doc.rab = hasil.rab.map(r => ({
            uraian: r.uraian || "Item",
            vol: Number(r.vol) || 1,
            satuan: r.satuan || "Unit",
            harga: Number(r.harga) || 0
          }));
        } else if (doc.hasOwnProperty(k) && hasil[k]) {
          doc[k] = hasil[k];
        }
      });
      doc.customPreviewHtml = "";
      saveDocs();
      renderAll();
      showToast(`Bagian ${section} berhasil diperbarui AI!`, "success");
    } catch (err) {
      showToast("Error AI: " + err.message, "error");
    } finally {
      hideLoading();
    }
  });
});

// ================= INIT =================
loadAllData();
renderAll();
