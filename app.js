const STORAGE_KEY = "proposal_resmi_pro_v1";
const API_KEY_STORAGE = "gemini_proposal_api_key";

let documents = [];
let activeId = null;

// Template bawaan untuk 10 kategori proposal
const CATEGORY_LABELS = {
  bantuan_pendidikan: "Bantuan Pendidikan",
  bantuan_sosial: "Bantuan Sosial / Ormas",
  pembangunan_desa: "Pembangunan / Infrastruktur",
  kegiatan_event: "Kegiatan / Event",
  sponsorship: "Sponsorship & Kerja Sama",
  bisnis_umkm: "Usaha / Bisnis & UMKM",
  pengadaan: "Pengadaan Barang / Jasa",
  penelitian: "Penelitian / Akademik",
  pelatihan: "Pelatihan / Workshop",
  bumdes: "BUMDes / Desa Wisata"
};

function createDefaultDoc(title = "PROPOSAL PERMOHONAN BANTUAN PERALATAN PEMBELAJARAN") {
  return {
    id: "doc_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    kategori: "bantuan_pendidikan",
    coverJudul: title,
    coverSubJudul: "SATUAN PENDIDIKAN NONFORMAL\nPROGRAM PENDIDIKAN KESETARAAN",
    tahunAnggaran: "2026",
    logoData: "",
    namaLembaga: "Pusat Kegiatan Belajar Masyarakat (PKBM) Taman Segara Anak",
    alamatKop: "Jalan Pariwisata, Desa Senaru, Kec. Bayan, Kab. Lombok Utara, NTB Kode Pos 83354",

    nomorSurat: "001/PKBM/V/2026",
    lampiranSurat: "1 (satu) berkas",
    halSurat: "Permohonan Bantuan Peralatan Pembelajaran",
    tujuanSurat: "Direktur Pendidikan Masyarakat dan Pendidikan Khusus\nKementerian Pendidikan Dasar dan Menengah Republik Indonesia\ndi – Jakarta",
    isiSurat: "Sehubungan dengan adanya program Bantuan Peralatan Pembelajaran Satuan Pendidikan Nonformal Tahun Anggaran 2026, bersama ini kami mengajukan permohonan bantuan untuk mendukung kegiatan pembelajaran pada lembaga kami.\n\nAdapun lembaga kami menyelenggarakan layanan pendidikan bagi masyarakat yang belum memperoleh pendidikan formal secara optimal. Saat ini kami masih mengalami keterbatasan sarana dan prasarana pembelajaran sehingga bantuan ini sangat dibutuhkan.\n\nSebagai bahan pertimbangan, bersama ini kami lampirkan proposal permohonan bantuan. Demikian permohonan ini kami sampaikan, atas perhatian dan bantuannya kami ucapkan terima kasih.",
    kotaTanggal: "Lombok Utara, 22 Desember 2026",

    kataPengantar: "Puji syukur kehadirat Allah SWT atas segala rahmat dan karunia-Nya sehingga proposal ini dapat disusun dengan baik.\n\nProposal ini disusun sebagai bentuk upaya dalam meningkatkan kualitas layanan pendidikan nonformal dan keterampilan peserta didik. Kami menyadari bahwa proposal ini masih memiliki kekurangan, oleh karena itu kritik dan saran yang membangun sangat kami harapkan.\n\nAkhir kata, kami berharap proposal ini dapat menjadi bahan pertimbangan dan memperoleh dukungan sebagaimana mestinya.",
    pendahuluan: "Pendidikan merupakan hak setiap warga negara guna meningkatkan kualitas sumber daya manusia. Melalui program pendidikan yang terencana, diharapkan masyarakat dapat memperoleh akses belajar yang merata dan relevan dengan perkembangan zaman.\n\nPerkembangan teknologi saat ini menuntut adanya fasilitas pendukung yang memadai agar proses kegiatan dapat berjalan secara efektif dan inovatif.",
    latarBelakang: "Saat ini lembaga kami masih mengalami keterbatasan peralatan pendukung seperti laptop, proyektor, printer, meja/kursi belajar, serta fasilitas pelatihan keterampilan.\n\nOleh karena itu, melalui proposal ini kami mengajukan permohonan bantuan guna meningkatkan kualitas layanan dan kompetensi peserta didik.",
    dasarHukum: "Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.\nPeraturan Pemerintah tentang Standar Nasional Pendidikan.\nProgram Bantuan Pemerintah Tahun Anggaran 2026.\nKetentuan peraturan perundang-undangan lain yang terkait.",
    tujuan: "Meningkatkan kualitas layanan pembelajaran.\nMendukung proses pembelajaran berbasis teknologi.\nMeningkatkan keterampilan peserta didik melalui pelatihan yang relevan.\nMenyediakan sarana dan prasarana yang memadai.",
    manfaat: "Membantu tutor/pengelola dalam proses pembelajaran.\nMeningkatkan minat dan semangat belajar peserta didik.\nMeningkatkan kompetensi keterampilan dan kemandirian.",

    npsn: "P2966090",
    statusLembaga: "Yayasan Swasta",
    ketua: "I Made Jaya",
    jabatanKetua: "Ketua PKBM Taman Segara Anak",
    sekretaris: "I Ketut Yadi",
    bendahara: "Putu Puspa Negara",
    tglSk: "20 Desember 2009",
    skIzin: "42.1.9/1779/04/DIKBUDPORA/2023",
    namaBank: "PT Bank NTB Syariah Cabang Tanjung Kab. Lombok Utara",
    noRekening: "00802 03126274",
    anRekening: "P2966090 PKBM Taman Segara Anak",
    npwp: "03.062.028.8-915.000",
    telepon: "081999979125",
    email: "pkbm.tamansegaraanak62@gmail.com",
    layananProgram: "Paket A setara SD\nPaket B setara SMP\nPaket C setara SMA\nKursus komputer & keterampilan",

    judulRab: "RAB Bantuan Sarana Prasarana dan Peralatan Pembelajaran Tahun 2026",
    rab: [
      { uraian: "Pengadaan Laptop", vol: 10, harga: 7500000 },
      { uraian: "Pengadaan Meja dan Kursi Belajar", vol: 20, harga: 1500000 },
      { uraian: "Sound System", vol: 1, harga: 12000000 }
    ],

    showPakta: true,
    showPernyataan: true,
    daftarLampiran: "REKENING BANK\nNPWP\nIZIN OPERASIONAL\nNPSN\nTANDA DAFTAR YAYASAN MENKUMHAM\nKTP PENGURUS\nKURIKULUM",
    lampiranImages: []
  };
}

// ================= STORAGE =================
function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    documents = raw ? JSON.parse(raw) : [];
  } catch {
    documents = [];
  }
  if (documents.length === 0) {
    documents.push(createDefaultDoc());
    saveStorage();
  }
  activeId = documents[0].id;
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
    document.getElementById("saveStatus").textContent = "● Tersimpan";
  } catch {
    document.getElementById("saveStatus").textContent = "● Penuh (kurangi gambar)";
  }
}

function getActiveDoc() {
  return documents.find(d => d.id === activeId) || documents[0];
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function textToList(text) {
  const lines = String(text || "").split("\n").map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return "<p>-</p>";
  return `<ol class="doc-list-ol">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join("")}</ol>`;
}

// ================= RENDER SIDEBAR =================
function renderDocList() {
  const list = document.getElementById("docList");
  list.innerHTML = "";

  documents.forEach(doc => {
    const li = document.createElement("li");
    li.className = "doc-item" + (doc.id === activeId ? " active" : "");

    const info = document.createElement("div");
    info.className = "doc-item-info";
    info.innerHTML = `
      <div class="doc-item-title">${escapeHtml(doc.coverJudul || "Tanpa Judul")}</div>
      <div class="doc-item-sub">${escapeHtml(CATEGORY_LABELS[doc.kategori] || doc.kategori)}</div>
    `;
    info.onclick = () => {
      activeId = doc.id;
      renderAll();
    };

    const delBtn = document.createElement("button");
    delBtn.className = "btn-del-doc";
    delBtn.textContent = "×";
    delBtn.title = "Hapus file";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      if (documents.length === 1) return alert("Minimal harus ada 1 file proposal.");
      if (confirm(`Hapus "${doc.coverJudul}"?`)) {
        documents = documents.filter(d => d.id !== doc.id);
        if (activeId === doc.id) activeId = documents[0].id;
        saveStorage();
        renderAll();
      }
    };

    li.append(info, delBtn);
    list.appendChild(li);
  });
}

// ================= RENDER FORM =================
const TEXT_FIELDS = [
  "kategori", "coverJudul", "coverSubJudul", "tahunAnggaran", "namaLembaga", "alamatKop",
  "nomorSurat", "lampiranSurat", "halSurat", "tujuanSurat", "isiSurat", "kotaTanggal",
  "kataPengantar", "pendahuluan", "latarBelakang", "dasarHukum", "tujuan", "manfaat",
  "npsn", "statusLembaga", "ketua", "jabatanKetua", "sekretaris", "bendahara",
  "tglSk", "skIzin", "namaBank", "noRekening", "anRekening", "npwp", "telepon", "email",
  "layananProgram", "judulRab", "daftarLampiran"
];

function renderForm() {
  const doc = getActiveDoc();
  TEXT_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = doc[id] || "";
  });
  document.getElementById("showPakta").checked = doc.showPakta !== false;
  document.getElementById("showPernyataan").checked = doc.showPernyataan !== false;

  renderRabEditor(doc);
  renderLampiranMini(doc);
}

function renderRabEditor(doc) {
  const container = document.getElementById("rabEditorList");
  container.innerHTML = "";

  doc.rab.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "rab-row";

    const u = document.createElement("input");
    u.type = "text";
    u.placeholder = "Uraian item";
    u.value = item.uraian;
    u.oninput = (e) => { item.uraian = e.target.value; saveStorage(); renderPreview(); };

    const v = document.createElement("input");
    v.type = "number";
    v.min = "0";
    v.value = item.vol;
    v.oninput = (e) => { item.vol = Number(e.target.value); saveStorage(); renderPreview(); };

    const h = document.createElement("input");
    h.type = "number";
    h.min = "0";
    h.value = item.harga;
    h.oninput = (e) => { item.harga = Number(e.target.value); saveStorage(); renderPreview(); };

    const del = document.createElement("button");
    del.type = "button";
    del.className = "btn btn-danger btn-sm";
    del.textContent = "×";
    del.onclick = () => {
      doc.rab.splice(idx, 1);
      saveStorage();
      renderRabEditor(doc);
      renderPreview();
    };

    row.append(u, v, h, del);
    container.appendChild(row);
  });
}

function renderLampiranMini(doc) {
  const grid = document.getElementById("lampiranPreviewMini");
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
      saveStorage();
      renderLampiranMini(doc);
      renderPreview();
    };
    item.appendChild(del);
    grid.appendChild(item);
  });
}

// ================= RENDER PREVIEW KERTAS A4 =================
function kopHtml(doc) {
  return `
    <div class="kop-surat">
      ${doc.logoData ? `<img src="${doc.logoData}" class="kop-logo" alt="Logo" />` : ""}
      <div class="kop-text">
        <h1>${escapeHtml(doc.namaLembaga)}</h1>
        <p>${escapeHtml(doc.alamatKop)}</p>
      </div>
    </div>
  `;
}

function renderPreview() {
  const doc = getActiveDoc();
  const container = document.getElementById("proposalDocument");

  // Hitung RAB
  let totalRab = 0;
  const rabRows = (doc.rab || []).map((item, i) => {
    const sub = (Number(item.vol) || 0) * (Number(item.harga) || 0);
    totalRab += sub;
    return `
      <tr>
        <td style="text-align:center;">${i + 1}</td>
        <td>${escapeHtml(item.uraian)}</td>
        <td style="text-align:center;">${Number(item.vol) || 0}</td>
        <td style="text-align:right;">${formatRupiah(item.harga)}</td>
        <td style="text-align:right;">${formatRupiah(sub)}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("totalRabDisplay").textContent = formatRupiah(totalRab);

  const lampiranPages = (doc.lampiranImages || []).map(img => `
    <div class="a4-page">
      <div class="section-title">${escapeHtml(img.name.replace(/\.[^/.]+$/, ""))}</div>
      <img src="${img.data}" class="lampiran-img-full" alt="${escapeHtml(img.name)}" />
    </div>
  `).join("");

  container.innerHTML = `
    <!-- HALAMAN 1: COVER -->
    <div class="a4-page cover-page">
      <div>
        <div class="cover-title">${escapeHtml(doc.coverJudul).replace(/\n/g, "<br>")}</div>
        <div class="cover-subtitle">${escapeHtml(doc.coverSubJudul).replace(/\n/g, "<br>")}</div>
        <div class="cover-year">TAHUN ANGGARAN ${escapeHtml(doc.tahunAnggaran)}</div>
      </div>

      ${doc.logoData ? `<img src="${doc.logoData}" class="cover-logo" alt="Logo Lembaga" />` : `<div style="height:120px;"></div>`}

      <div class="cover-footer">
        <h4>OLEH :</h4>
        <table class="doc-table-meta">
          <tr><td style="width:130px;">Nama Lembaga</td><td>: ${escapeHtml(doc.namaLembaga)}</td></tr>
          <tr><td>NPSN / Reg.</td><td>: ${escapeHtml(doc.npsn)}</td></tr>
          <tr><td>Alamat</td><td>: ${escapeHtml(doc.alamatKop)}</td></tr>
        </table>
      </div>
    </div>

    <!-- HALAMAN 2: SURAT PENGANTAR -->
    <div class="a4-page">
      ${kopHtml(doc)}
      <table class="doc-table-meta">
        <tr><td style="width:100px;">Nomor</td><td>: ${escapeHtml(doc.nomorSurat)}</td></tr>
        <tr><td>Lampiran</td><td>: ${escapeHtml(doc.lampiranSurat)}</td></tr>
        <tr><td>Hal</td><td>: <strong>${escapeHtml(doc.halSurat)}</strong></td></tr>
      </table>

      <div style="margin: 18px 0;">
        <p>Kepada Yth.</p>
        <p class="justify-text" style="text-align:left;">${escapeHtml(doc.tujuanSurat)}</p>
      </div>

      <p>Dengan hormat,</p>
      <p class="justify-text" style="margin-top:8px;">${escapeHtml(doc.isiSurat)}</p>

      <div class="ttd-single">
        <p>${escapeHtml(doc.kotaTanggal)}</p>
        <p>${escapeHtml(doc.jabatanKetua)},</p>
        <div class="ttd-space"></div>
        <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
      </div>
    </div>

    <!-- HALAMAN 3: KATA PENGANTAR -->
    <div class="a4-page">
      <div class="section-title">KATA PENGANTAR</div>
      <p class="justify-text">${escapeHtml(doc.kataPengantar)}</p>
      <div class="ttd-single">
        <p>${escapeHtml(doc.kotaTanggal)}</p>
        <p>${escapeHtml(doc.jabatanKetua)},</p>
        <div class="ttd-space"></div>
        <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
      </div>
    </div>

    <!-- HALAMAN 4: ISI UTAMA -->
    <div class="a4-page">
      ${kopHtml(doc)}
      <div class="sub-heading">A. Pendahuluan</div>
      <p class="justify-text">${escapeHtml(doc.pendahuluan)}</p>

      <div class="sub-heading">B. Latar Belakang</div>
      <p class="justify-text">${escapeHtml(doc.latarBelakang)}</p>

      <div class="sub-heading">C. Dasar Hukum</div>
      ${textToList(doc.dasarHukum)}

      <div class="sub-heading">D. Tujuan</div>
      ${textToList(doc.tujuan)}

      <div class="sub-heading">E. Manfaat</div>
      ${textToList(doc.manfaat)}
    </div>

    <!-- HALAMAN 5: PROFIL LEMBAGA -->
    <div class="a4-page">
      ${kopHtml(doc)}
      <div class="section-title">PROFIL SINGKAT LEMBAGA</div>
      <table class="profil-table">
        <tr><td style="width:210px;">Nama Lembaga</td><td>: ${escapeHtml(doc.namaLembaga)}</td></tr>
        <tr><td>NPSN / No. Registrasi</td><td>: ${escapeHtml(doc.npsn)}</td></tr>
        <tr><td>Status Lembaga</td><td>: ${escapeHtml(doc.statusLembaga)}</td></tr>
        <tr><td>Ketua / Pimpinan</td><td>: ${escapeHtml(doc.ketua)}</td></tr>
        <tr><td>Sekretaris</td><td>: ${escapeHtml(doc.sekretaris)}</td></tr>
        <tr><td>Bendahara</td><td>: ${escapeHtml(doc.bendahara)}</td></tr>
        <tr><td>Alamat Lengkap</td><td>: ${escapeHtml(doc.alamatKop)}</td></tr>
        <tr><td>Tanggal SK Pendirian</td><td>: ${escapeHtml(doc.tglSk)}</td></tr>
        <tr><td>SK Izin Operasional</td><td>: ${escapeHtml(doc.skIzin)}</td></tr>
        <tr><td>Nama Bank</td><td>: ${escapeHtml(doc.namaBank)}</td></tr>
        <tr><td>Nomor Rekening</td><td>: ${escapeHtml(doc.noRekening)}</td></tr>
        <tr><td>Atas Nama Rekening</td><td>: ${escapeHtml(doc.anRekening)}</td></tr>
        <tr><td>NPWP</td><td>: ${escapeHtml(doc.npwp)}</td></tr>
        <tr><td>No. Telepon / Email</td><td>: ${escapeHtml(doc.telepon)} / ${escapeHtml(doc.email)}</td></tr>
      </table>

      <div class="sub-heading">Layanan dan Program :</div>
      ${textToList(doc.layananProgram)}

      <div class="ttd-double">
        <div class="ttd-col">
          <p>Mengetahui,<br>${escapeHtml(doc.jabatanKetua)}</p>
          <div class="ttd-space"></div>
          <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
        </div>
        <div class="ttd-col">
          <p>${escapeHtml(doc.kotaTanggal)}<br>Sekretaris,</p>
          <div class="ttd-space"></div>
          <p class="ttd-name">${escapeHtml(doc.sekretaris)}</p>
        </div>
      </div>
    </div>

    <!-- HALAMAN 6: RAB -->
    <div class="a4-page">
      ${kopHtml(doc)}
      <div class="section-title">${escapeHtml(doc.judulRab)}</div>
      <table class="rab-table">
        <thead>
          <tr>
            <th style="width:6%;">NO</th>
            <th style="width:44%;">URAIAN</th>
            <th style="width:12%;">VOL</th>
            <th style="width:19%;">HARGA SATUAN</th>
            <th style="width:19%;">JUMLAH</th>
          </tr>
        </thead>
        <tbody>${rabRows}</tbody>
        <tfoot>
          <tr>
            <th colspan="4" style="text-align:right;">TOTAL</th>
            <th style="text-align:right;">${formatRupiah(totalRab)}</th>
          </tr>
        </tfoot>
      </table>

      <div class="ttd-double">
        <div class="ttd-col">
          <p>Ketua,</p>
          <div class="ttd-space"></div>
          <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
        </div>
        <div class="ttd-col">
          <p>${escapeHtml(doc.kotaTanggal)}<br>Sekretaris,</p>
          <div class="ttd-space"></div>
          <p class="ttd-name">${escapeHtml(doc.sekretaris)}</p>
        </div>
      </div>
    </div>

    ${doc.showPakta ? `
    <div class="a4-page">
      ${kopHtml(doc)}
      <div class="section-title">PAKTA INTEGRITAS</div>
      <p>Saya yang bertanda tangan di bawah ini :</p>
      <table class="doc-table-meta" style="margin-top:8px;">
        <tr><td style="width:150px;">Nama</td><td>: ${escapeHtml(doc.ketua)}</td></tr>
        <tr><td>Jabatan</td><td>: ${escapeHtml(doc.jabatanKetua)}</td></tr>
        <tr><td>Alamat Lembaga</td><td>: ${escapeHtml(doc.alamatKop)}</td></tr>
      </table>
      <p class="justify-text">Dalam rangka pelaksanaan penyaluran bantuan Tahun Anggaran ${escapeHtml(doc.tahunAnggaran)}, dengan ini saya menyatakan bahwa saya:</p>
      <ol class="doc-list-ol">
        <li>Tidak akan melakukan praktik korupsi, kolusi, dan nepotisme (KKN).</li>
        <li>Akan melaporkan kepada pihak yang berwenang apabila mengetahui ada indikasi KKN dalam proses pelaksanaan bantuan.</li>
        <li>Akan mengelola dan melaksanakan bantuan sesuai petunjuk teknis dan Rencana Anggaran Biaya (RAB).</li>
        <li>Apabila melanggar pernyataan dalam Pakta Integritas ini, saya bersedia dikenakan sanksi sesuai peraturan perundang-undangan yang berlaku.</li>
      </ol>
      <div class="ttd-single">
        <p>${escapeHtml(doc.kotaTanggal)}</p>
        <p>${escapeHtml(doc.jabatanKetua)},</p>
        <div class="meterai-box">Meterai Rp10.000</div>
        <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
      </div>
    </div>` : ""}

    ${doc.showPernyataan ? `
    <div class="a4-page">
      ${kopHtml(doc)}
      <div class="section-title">SURAT PERNYATAAN<br>TIDAK MEMILIKI TUNGGAKAN LAPORAN BANTUAN</div>
      <p>Yang bertanda tangan di bawah ini :</p>
      <table class="doc-table-meta" style="margin-top:8px;">
        <tr><td style="width:150px;">Nama</td><td>: ${escapeHtml(doc.ketua)}</td></tr>
        <tr><td>Jabatan</td><td>: ${escapeHtml(doc.jabatanKetua)}</td></tr>
        <tr><td>Nama Lembaga</td><td>: ${escapeHtml(doc.namaLembaga)}</td></tr>
        <tr><td>Alamat Lembaga</td><td>: ${escapeHtml(doc.alamatKop)}</td></tr>
      </table>
      <p class="justify-text">Dengan ini menyatakan dengan sebenarnya bahwa lembaga yang kami pimpin tidak memiliki tunggakan laporan bantuan pemerintah tahun anggaran sebelumnya, baik yang bersumber dari APBN maupun sumber lainnya yang sah.</p>
      <p class="justify-text">Apabila di kemudian hari pernyataan ini tidak benar, kami bersedia menerima sanksi sesuai ketentuan peraturan perundang-undangan yang berlaku.</p>
      <div class="ttd-single">
        <p>${escapeHtml(doc.kotaTanggal)}</p>
        <p>${escapeHtml(doc.jabatanKetua)},</p>
        <div class="meterai-box">Meterai Rp10.000</div>
        <p class="ttd-name">${escapeHtml(doc.ketua)}</p>
      </div>
    </div>` : ""}

    <!-- HALAMAN DAFTAR LAMPIRAN -->
    <div class="a4-page">
      <div class="section-title">LAMPIRAN - LAMPIRAN</div>
      ${textToList(doc.daftarLampiran)}
    </div>

    ${lampiranPages}
  `;
}

function renderAll() {
  renderDocList();
  renderForm();
  renderPreview();
}

// ================= EVENT LISTENERS =================
TEXT_FIELDS.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("input", (e) => {
    const doc = getActiveDoc();
    doc[id] = e.target.value;
    saveStorage();
    if (id === "coverJudul" || id === "kategori") renderDocList();
    renderPreview();
  });
});

document.getElementById("showPakta").addEventListener("change", (e) => {
  getActiveDoc().showPakta = e.target.checked;
  saveStorage();
  renderPreview();
});

document.getElementById("showPernyataan").addEventListener("change", (e) => {
  getActiveDoc().showPernyataan = e.target.checked;
  saveStorage();
  renderPreview();
});

document.getElementById("logoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    getActiveDoc().logoData = reader.result;
    saveStorage();
    renderPreview();
  };
  reader.readAsDataURL(file);
});

document.getElementById("lampiranImgInput").addEventListener("change", (e) => {
  const files = Array.from(e.target.files);
  const doc = getActiveDoc();
  if (!doc.lampiranImages) doc.lampiranImages = [];

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      doc.lampiranImages.push({ name: file.name, data: reader.result });
      saveStorage();
      renderLampiranMini(doc);
      renderPreview();
    };
    reader.readAsDataURL(file);
  });
  e.target.value = "";
});

document.getElementById("btnNewDoc").addEventListener("click", () => {
  const d = createDefaultDoc("PROPOSAL BARU " + (documents.length + 1));
  documents.unshift(d);
  activeId = d.id;
  saveStorage();
  renderAll();
});

document.getElementById("btnDuplicateDoc").addEventListener("click", () => {
  const copy = JSON.parse(JSON.stringify(getActiveDoc()));
  copy.id = "doc_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  copy.coverJudul = copy.coverJudul + " (SALINAN)";
  documents.unshift(copy);
  activeId = copy.id;
  saveStorage();
  renderAll();
});

document.getElementById("btnAddRab").addEventListener("click", () => {
  getActiveDoc().rab.push({ uraian: "", vol: 1, harga: 0 });
  saveStorage();
  renderRabEditor(getActiveDoc());
  renderPreview();
});

document.getElementById("btnPrint").addEventListener("click", () => window.print());

// ================= EXPORT KE WORD (.DOC) =================
document.getElementById("btnExportDoc").addEventListener("click", () => {
  const doc = getActiveDoc();
  const content = document.getElementById("proposalDocument").innerHTML;

  const wordHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>${escapeHtml(doc.coverJudul)}</title>
      <style>
        body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.5; }
        .a4-page { page-break-after: always; margin-bottom: 20px; }
        .section-title { font-size: 13pt; font-weight: bold; text-align: center; text-transform: uppercase; }
        .sub-heading { font-size: 12pt; font-weight: bold; margin-top: 12pt; }
        .justify-text { text-align: justify; }
        table { border-collapse: collapse; width: 100%; }
        .rab-table th, .rab-table td { border: 1px solid #000; padding: 5px; font-size: 11pt; }
        .kop-surat { border-bottom: 3px double #000; text-align: center; margin-bottom: 12pt; }
        .ttd-name { font-weight: bold; text-decoration: underline; }
        .meterai-box { border: 1px dashed #666; padding: 4px 10px; font-size: 9pt; }
      </style>
    </head>
    <body>${content}</body>
    </html>
  `;

  const blob = new Blob(["\ufeff", wordHtml], { type: "application/msword" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const safeName = (doc.coverJudul || "proposal").replace(/[^a-zA-Z0-9\s-]/g, "").trim().replace(/\s+/g, "_");
  a.download = `${safeName}.doc`;
  a.click();
});

// ================= BACKUP & IMPORT JSON =================
document.getElementById("btnExportJson").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(documents, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "arsip-proposal-resmi.json";
  a.click();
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
        saveStorage();
        renderAll();
      } else {
        alert("Format file JSON tidak valid.");
      }
    } catch {
      alert("Gagal membaca file JSON.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// ================= ASISTEN AI GEMINI =================
const apiKeyInput = document.getElementById("aiApiKey");
apiKeyInput.value = localStorage.getItem(API_KEY_STORAGE) || "";
apiKeyInput.addEventListener("input", (e) => localStorage.setItem(API_KEY_STORAGE, e.target.value.trim()));

document.getElementById("btnGenerateAI").addEventListener("click", async () => {
  const promptText = document.getElementById("aiPrompt").value.trim();
  const apiKey = apiKeyInput.value.trim();
  const kategori = CATEGORY_LABELS[document.getElementById("kategori").value] || "Proposal Umum";
  const btn = document.getElementById("btnGenerateAI");

  if (!promptText) return alert("Tulis dulu ide/kebutuhan proposalnya.");
  if (!apiKey) return alert("Masukkan API Key Gemini terlebih dahulu.");

  btn.disabled = true;
  btn.textContent = "⏳ Sedang meracik proposal...";

  const instruksi = `
Buatkan isi proposal resmi bahasa Indonesia untuk kategori "${kategori}" berdasarkan permintaan:
"${promptText}"

Balas HANYA dalam format JSON murni tanpa backticks dengan struktur:
{
  "coverJudul": "JUDUL PROPOSAL HURUF BESAR",
  "halSurat": "Perihal singkat",
  "isiSurat": "2-3 paragraf surat pengantar formal",
  "kataPengantar": "2 paragraf kata pengantar",
  "pendahuluan": "2 paragraf pendahuluan",
  "latarBelakang": "2 paragraf latar belakang",
  "tujuan": "Poin 1\\nPoin 2\\nPoin 3",
  "manfaat": "Poin 1\\nPoin 2\\nPoin 3",
  "judulRab": "RAB ...",
  "rab": [{ "uraian": "Nama barang/jasa", "vol": 1, "harga": 100000 }]
}`;

  try {
    const res = await fetch(
      ``https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: instruksi }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "Gagal memanggil Gemini API");

    const hasil = JSON.parse(data.candidates[0].content.parts[0].text);
    const doc = getActiveDoc();

    Object.keys(hasil).forEach(key => {
      if (key === "rab" && Array.isArray(hasil.rab)) {
        doc.rab = hasil.rab.map(r => ({
          uraian: r.uraian || "Item",
          vol: Number(r.vol) || 1,
          harga: Number(r.harga) || 0
        }));
      } else if (doc.hasOwnProperty(key) && hasil[key]) {
        doc[key] = hasil[key];
      }
    });

    saveStorage();
    renderAll();
  } catch (err) {
    alert("Error AI: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ Isi Judul, Narasi & RAB Otomatis dengan AI";
  }
});

// Jalankan Aplikasi
loadStorage();
renderAll();
