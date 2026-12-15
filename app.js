(() => {
  const PORTION_DATA = {
    1: {
      total: "Rp 9.000",
      items: [
        ["Ayam potong", "100 g"],
        ["Kecap manis", "1 sdm"],
        ["Bawang putih", "1 siung"],
        ["Garam (tak dikali penuh)", "1/4 sdt"],
      ],
    },
    5: {
      total: "Rp 45.000",
      items: [
        ["Ayam potong", "500 g"],
        ["Kecap manis", "3 sdm"],
        ["Bawang putih", "4 siung"],
        ["Garam (tak dikali penuh)", "1 sdt"],
      ],
    },
    20: {
      total: "Rp 180.000",
      items: [
        ["Ayam potong", "2 kg"],
        ["Kecap manis", "10 sdm"],
        ["Bawang putih", "14 siung"],
        ["Garam (tak dikali penuh)", "2,5 sdt"],
      ],
    },
    50: {
      total: "Rp 450.000",
      items: [
        ["Ayam potong", "5 kg"],
        ["Kecap manis", "24 sdm"],
        ["Bawang putih", "32 siung"],
        ["Garam (tak dikali penuh)", "5 sdt (bertahap)"],
      ],
    },
  };

  const COOK_STEPS = [
    {
      title: "Panaskan sedikit minyak lalu tumis bawang putih sampai harum.",
      ings: [["Minyak goreng", "4 sdm"], ["Bawang putih", "12 siung"]],
      tip: "Gunakan api sedang agar bawang tidak cepat gosong untuk porsi besar.",
    },
    {
      title: "Tuang santan sedikit demi sedikit sambil diaduk pelan.",
      ings: [["Santan encer", "2 liter"], ["Garam (tak dikali penuh)", "2 sdm"]],
      tip: "Porsi besar: tambahkan garam bertahap dan cicipi di tiap tahap.",
    },
    {
      title: "Masukkan kangkung bertahap, aduk cepat hingga layu merata.",
      ings: [["Kangkung segar", "10 ikat"], ["Kecap manis", "4 sdm"]],
      tip: "Aduk dari bagian bawah wajan agar kematangan merata.",
    },
  ];

  const SCREENS = [
    { id: "01", code: "sLogin", flow: "FLOW 1 · AUTENTIKASI", title: "01 · Masuk", desc: "Layar masuk akun Takar dengan input email/kata sandi, tautan lupa kata sandi, dan opsi daftar akun baru." },
    { id: "02", code: "sDaftar", flow: "FLOW 1 · AUTENTIKASI", title: "02 · Daftar Akun", desc: "Registrasi akun baru dengan validasi kata sandi dan persetujuan pembaruan resep." },
    { id: "03", code: "sVerif", flow: "FLOW 1 · AUTENTIKASI", title: "03 · Verifikasi OTP", desc: "Input 6 digit kode verifikasi email sebelum akun aktif." },
    { id: "13", code: "sVdone", flow: "FLOW 1 · AUTENTIKASI", title: "13 · Verifikasi Selesai", desc: "Konfirmasi akun aktif yang mengarahkan langsung ke Beranda." },
    { id: "04", code: "sHome", flow: "FLOW 2 · BERANDA", title: "04 · Beranda", desc: "Halaman utama penemuan resep hemat dengan pencarian cepat, filter alat dapur, 1 kartu unggulan, dan daftar resep terbaru." },
    { id: "14", code: "sCari", flow: "FLOW 2 · PENCARIAN", title: "14 · Cari Resep", desc: "Pencarian awal dengan riwayat pencarian terakhir dan chip bahan yang sering dicari." },
    { id: "05", code: "sHasil", flow: "FLOW 2 · FILTER", title: "05 · Hasil & Filter Alat", desc: "Filter alat dapur (Rice Cooker/Wajan/Oven), batas biaya per porsi, dan urutan hasil." },
    { id: "06", code: "sDetail", flow: "FLOW 3 · DETAIL RESEP", title: "06 · Detail Resep", desc: "Layar unggulan: Pengatur Porsi 1/5/20/50 otomatis menghitung ulang takaran bahan dan estimasi biaya total." },
    { id: "07", code: "sMasak", flow: "FLOW 4 · MODE MASAK", title: "07 · Mode Masak", desc: "Panduan langkah bersuara dengan tipografi besar ramah dapur, indikator suara aktif, dan layar tetap menyala." },
    { id: "15", code: "sSelM", flow: "FLOW 4 · SELESAI MASAK", title: "15 · Selesai Masak", desc: "Ringkasan hasil memasak beserta porsi dan estimasi biaya sebelum memberi ulasan." },
    { id: "16", code: "sUlas", flow: "FLOW 5 · ULASAN", title: "16 · Form Beri Ulasan", desc: "Form penilaian 1 sampai 5, kolom komentar, dan unggah foto hasil masakan." },
    { id: "08", code: "sUlasan", flow: "FLOW 5 · ULASAN", title: "08 · Ulasan & Komentar", desc: "Ringkasan rating komunitas dan daftar ulasan pengguna lain pada resep." },
    { id: "09", code: "sTulisB", flow: "FLOW 6 · TULIS RESEP", title: "09 · Tulis Bahan", desc: "Input bahan dengan validasi satuan wajib (sdt/sdm/gram/siung) serta opsi bumbu tak dikali penuh." },
    { id: "10", code: "sTulisL", flow: "FLOW 6 · TULIS RESEP", title: "10 · Langkah & Suara", desc: "Urutan langkah memasak, foto berurutan, dan fitur catat resep lewat suara." },
    { id: "11", code: "sStat", flow: "FLOW 6 · STATISTIK", title: "11 · Statistik Penulis", desc: "Performa resep terbit (Dilihat, Disimpan, Dimasak), grafik mingguan, dan lencana penulis." },
    { id: "12", code: "sKoleksi", flow: "FLOW 7 · KOLEKSI", title: "12 · Koleksi Saya", desc: "Tab Tersimpan, Resep Saya, dan Disalin dari penulis lain." },
    { id: "17", code: "sProfil", flow: "FLOW 7 · PROFIL", title: "17 · Profil Pengguna", desc: "Halaman profil terpisah dengan ringkasan resep terbit, pengaturan, bantuan, dan keluar akun." },
  ];

  const state = {
    screen: "04",
    portion: 5,
    toolFilter: "Rice Cooker",
    sortBy: "Biaya Termurah",
    cookStep: 1,
    voicePlaying: true,
    reviewRating: 5,
    koleksiTab: "Tersimpan",
  };

  // Hero Portion Interactive Widget
  document.querySelectorAll("[data-hero-portion]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = Number(btn.getAttribute("data-hero-portion"));
      document.querySelectorAll("[data-hero-portion]").forEach((b) => b.classList.toggle("is-active", b === btn));
      const data = PORTION_DATA[p];
      document.getElementById("hero-budget-label").textContent = `Estimasi ${p} porsi`;
      document.getElementById("hero-budget-total").textContent = data.total;
      document.getElementById("hero-ingredients").innerHTML = data.items
        .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
        .join("");
    });
  });

  function renderNav(activeTab) {
    const tabs = [
      ["Beranda", "04"],
      ["Tulis", "09"],
      ["Statistik", "11"],
      ["Koleksi", "12"],
      ["Profil", "17"],
    ];
    return `<nav class="m-nav" aria-label="Navigasi aplikasi">${tabs
      .map(
        ([label, target]) =>
          `<button type="button" class="${label === activeTab ? "is-active" : ""}" data-go="${target}"><span class="m-bar"></span><span>${label}</span></button>`
      )
      .join("")}</nav>`;
  }

  function renderScreen() {
    const vp = document.getElementById("proto-viewport");
    const meta = SCREENS.find((s) => s.id === state.screen) || SCREENS[4];
    document.getElementById("proto-active-label").textContent = `${meta.title} (${meta.code})`;
    document.getElementById("proto-flow-tag").textContent = meta.flow;
    document.getElementById("proto-info-title").textContent = meta.title;
    document.getElementById("proto-info-desc").textContent = meta.desc;

    document.querySelectorAll(".screen-nav-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-screen-id") === state.screen);
    });

    let html = "";
    switch (state.screen) {
      case "01":
        html = `
          <div class="m-scroll" style="padding-top:24px;gap:14px;">
            <div style="font-family:var(--serif);font-size:30px;font-weight:700;color:var(--accent);">Takar</div>
            <div>
              <h2 class="m-h1">Mari memasak hemat.</h2>
              <p class="m-sub" style="margin-top:4px;">Masuk untuk membuka resep tersimpan, pengatur porsi, dan estimasi biaya dapurmu.</p>
            </div>
            <div class="m-field"><label>Email</label><input type="email" value="a123z4i6z@gmail.com" placeholder="a123z4i6z@gmail.com" /></div>
            <div class="m-field"><label>Kata sandi</label><input type="password" placeholder="Masukkan kata sandi" /></div>
            <button type="button" class="m-btn m-btn-primary" data-go="04">Masuk ke Takar</button>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <button type="button" class="m-btn m-btn-secondary" data-go="04">Google</button>
              <button type="button" class="m-btn m-btn-secondary" data-go="04">Facebook</button>
            </div>
            <button type="button" class="link-btn" style="text-align:left;" data-go="02">Belum punya akun? Daftar sekarang</button>
          </div>`;
        break;

      case "02":
        html = `
          <div class="m-scroll">
            <button type="button" class="m-back" data-go="01">&larr; Kembali</button>
            <h2 class="m-h1">Buat Akun Baru</h2>
            <p class="m-sub">Simpan resep favoritmu dan tulis resep dengan takaran jelas.</p>
            <div class="m-field"><label>Nama lengkap</label><input type="text" value="Abdul Aziz" placeholder="Abdul Aziz" /></div>
            <div class="m-field"><label>Email</label><input type="email" value="a123z4i6z@gmail.com" placeholder="a123z4i6z@gmail.com" /></div>
            <div class="m-field"><label>Kata sandi</label><input type="password" placeholder="Minimal 8 karakter" /></div>
            <div class="m-field"><label>Konfirmasi kata sandi</label><input type="password" placeholder="Ulangi kata sandi" /></div>
            <button type="button" class="m-btn m-btn-primary" data-go="03">Daftar Akun</button>
            <button type="button" class="link-btn" style="text-align:left;" data-go="01">Sudah punya akun? Masuk</button>
          </div>`;
        break;

      case "03":
        html = `
          <div class="m-scroll">
            <button type="button" class="m-back" data-go="02">&larr; Kembali</button>
            <h2 class="m-h1">Verifikasi Email</h2>
            <p class="m-sub">Masukkan 6 digit kode verifikasi yang dikirim ke <strong>a123z4i6z@gmail.com</strong>.</p>
            <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0;">
              ${["4", "8", "2", "9", "-", "-"]
                .map(
                  (d, i) =>
                    `<div style="height:48px;border-radius:10px;background:#fff;border:1.5px solid ${i < 4 ? "var(--accent)" : "var(--border-strong)"};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">${d}</div>`
                )
                .join("")}
            </div>
            <button type="button" class="m-btn m-btn-primary" data-go="13">Verifikasi &amp; Lanjutkan</button>
            <p class="m-sub">Belum menerima kode? Kirim ulang (00:45)</p>
          </div>`;
        break;

      case "13":
        html = `
          <div class="m-scroll" style="justify-content:center;align-items:center;text-align:center;gap:16px;">
            <div style="width:76px;height:76px;border-radius:38px;background:var(--sage-soft);border:2px solid var(--sage);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:24px;font-weight:700;color:var(--sage);">OK</div>
            <h2 class="m-h1">Verifikasi Selesai</h2>
            <p class="m-sub" style="max-width:260px;">Akun Takar kamu sudah aktif dan siap digunakan untuk mengatur takaran serta estimasi biaya masak.</p>
            <button type="button" class="m-btn m-btn-primary" data-go="04">Masuk ke Beranda</button>
          </div>`;
        break;

      case "04":
        html = `
          <div class="m-scroll">
            <div class="m-topbar">
              <div>
                <p class="m-sub">Halo, [Nama]</p>
                <h2 class="m-h1" style="font-size:20px;">Mau masak apa hari ini?</h2>
              </div>
              <button type="button" data-go="17" style="width:38px;height:38px;border-radius:19px;border:1px solid var(--border-strong);background:var(--subtle);font-weight:800;font-size:12px;">AA</button>
            </div>
            <button type="button" data-go="14" style="width:100%;text-align:left;padding:11px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--muted);font-size:12.5px;">
              Cari resep atau bahan (mis. telur, kangkung)
            </button>
            <div class="m-chip-row">
              <button type="button" class="m-chip is-active" data-go="05">Alat saya</button>
              <button type="button" class="m-chip" data-go="05">Urutkan: Hemat</button>
              <button type="button" class="m-chip is-sage" data-go="05">&le; Rp 10.000</button>
            </div>
            <h3 class="m-h2">Resep Populer</h3>
            <div class="m-card" data-go="06" style="cursor:pointer;display:flex;flex-direction:column;gap:8px;">
              <div class="m-photo"><img src="assets/menus/ayam-kecap.jpg" alt="Ayam Kecap Rumahan" loading="lazy" /></div>
              <div class="m-chip-row">
                <span class="m-chip is-sage">Rp 9.000 / porsi</span>
                <span class="m-chip">Cocok untuk 1 orang</span>
              </div>
              <div class="m-h2">Ayam Kecap Rumahan</div>
              <p class="m-sub">25 mnt · Wajan · 4,5 (28 ulasan)</p>
            </div>
            <h3 class="m-h2">Resep Terbaru &amp; Hemat</h3>
            ${[
              ["Nasi Goreng Telur", "Rp 6.000 / porsi", "15 mnt · Wajan · Cocok untuk 1 orang", "assets/menus/nasi-goreng.jpg"],
              ["Tumis Kangkung", "Rp 3.000 / porsi", "10 mnt · Wajan · Bisa 1-50 porsi", "assets/menus/tumis-kangkung.jpg"],
            ]
              .map(
                ([t, pr, m, img]) => `
                <div class="m-card" data-go="06" style="cursor:pointer;display:flex;gap:10px;align-items:center;">
                  <img src="${img}" alt="${t}" loading="lazy" style="width:56px;height:56px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;" />
                  <div>
                    <div style="font-size:13.5px;font-weight:700;">${t}</div>
                    <div style="font-size:12px;font-weight:700;color:var(--sage);">${pr}</div>
                    <div class="m-sub" style="font-size:11px;">${m}</div>
                  </div>
                </div>`
              )
              .join("")}
          </div>
          ${renderNav("Beranda")}`;
        break;

      case "14":
        html = `
          <div class="m-scroll">
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="m-back" data-go="04">&larr;</button>
              <input type="text" value="telur, nasi" style="flex:1;padding:10px 12px;border-radius:10px;border:1.5px solid var(--accent);font-size:13px;" />
              <button type="button" class="m-chip is-active" data-go="05">Cari</button>
            </div>
            <div class="m-sub" style="font-weight:700;">Pencarian terakhir</div>
            ${["telur, nasi", "ayam kecap hemat", "tumis kangkung 20 porsi"]
              .map((q) => `<button type="button" data-go="05" class="m-card" style="text-align:left;font-size:12.5px;font-weight:600;">${q}</button>`)
              .join("")}
            <div class="m-sub" style="font-weight:700;">Bahan sering dicari</div>
            <div class="m-chip-row">
              ${["Telur", "Ayam", "Kangkung", "Tahu", "Tempe"].map((b) => `<button type="button" class="m-chip" data-go="05">${b}</button>`).join("")}
            </div>
            <div style="margin-top:auto;">
              <button type="button" class="m-btn m-btn-primary" data-go="05">Cari Resep Sekarang (Enter)</button>
            </div>
          </div>`;
        break;

      case "05":
        html = `
          <div class="m-scroll">
            <div class="m-topbar">
              <button type="button" class="m-back" data-go="14">&larr; telur, nasi</button>
              <span class="m-sub">5 resep ditemukan</span>
            </div>
            <div class="m-chip-row">
              <span class="m-chip is-active">${state.toolFilter} &times;</span>
              <span class="m-chip is-sage">&le; Rp 10.000 &times;</span>
            </div>
            <div class="m-card" data-go="06" style="cursor:pointer;display:flex;gap:10px;align-items:center;">
              <img src="assets/menus/nasi-tim-ayam.jpg" alt="Nasi Tim Ayam" loading="lazy" style="width:56px;height:56px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;" />
              <div>
                <div style="font-weight:700;font-size:13.5px;">Nasi Tim Ayam ${state.toolFilter}</div>
                <div style="font-size:12px;font-weight:700;color:var(--sage);">Rp 8.000 / porsi · 30 mnt</div>
              </div>
            </div>
            <div class="m-card" style="border-radius:16px;display:flex;flex-direction:column;gap:12px;margin-top:4px;">
              <div class="m-h2">Filter Alat &amp; Anggaran</div>
              <div>
                <div class="m-sub" style="font-weight:700;margin-bottom:6px;">Alat yang saya punya</div>
                <div class="m-chip-row">
                  ${["Rice Cooker", "Wajan", "Oven"]
                    .map(
                      (tool) =>
                        `<button type="button" class="m-chip ${state.toolFilter === tool ? "is-active" : ""}" data-tool="${tool}">${tool}</button>`
                    )
                    .join("")}
                </div>
              </div>
              <div>
                <div class="m-sub" style="font-weight:700;margin-bottom:6px;">Urutkan hasil</div>
                <div class="m-chip-row">
                  ${["Biaya Termurah", "Waktu Masak", "Kecocokan"]
                    .map(
                      (s) =>
                        `<button type="button" class="m-chip ${state.sortBy === s ? "is-active" : ""}" data-sort="${s}">${s}</button>`
                    )
                    .join("")}
                </div>
              </div>
              <button type="button" class="m-btn m-btn-primary" data-go="06">Terapkan Filter (5 Resep)</button>
            </div>
          </div>`;
        break;

      case "06": {
        const pd = PORTION_DATA[state.portion];
        html = `
          <div class="m-scroll">
            <div class="m-topbar">
              <button type="button" class="m-back" data-go="04">&larr; Detail Resep</button>
              <button type="button" class="link-btn" data-go="12">Simpan</button>
            </div>
            <div class="m-photo"><img src="assets/menus/ayam-kecap.jpg" alt="Ayam Kecap Rumahan" loading="lazy" /></div>
            <h2 class="m-h1">Ayam Kecap Rumahan</h2>
            <div class="m-chip-row">
              <span class="m-chip">Cocok untuk 1 orang</span>
              <span class="m-chip">Cocok untuk acara</span>
            </div>
            <div>
              <div class="m-sub" style="font-weight:700;color:var(--ink);margin-bottom:6px;">Pengatur Porsi (klik untuk ubah)</div>
              <div class="portion-tabs">
                ${[1, 5, 20, 50]
                  .map(
                    (p) =>
                      `<button type="button" class="portion-btn ${state.portion === p ? "is-active" : ""}" data-proto-portion="${p}">${p} porsi</button>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="motif-budget" style="margin-top:0;">
              <div>
                <span class="budget-label">Perkiraan Biaya (${state.portion} porsi)</span>
                <strong class="budget-total" style="font-size:15px;">${pd.total}</strong>
              </div>
              <span class="budget-per" style="font-size:12px;">Rp 9.000 / porsi</span>
            </div>
            <div class="m-card">
              <div style="font-size:12.5px;font-weight:700;margin-bottom:6px;">Daftar Bahan (${state.portion} porsi)</div>
              <ul class="motif-ingredients" style="margin:0;">
                ${pd.items.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("")}
              </ul>
              <p style="font-size:11px;color:var(--amber);font-weight:600;margin:8px 0 0;">Tips: tambah bumbu bertahap, cicipi tiap tahap.</p>
            </div>
            <button type="button" class="link-btn" style="text-align:left;" data-go="08">Disalin dari [Penulis Asli] · Lihat 28 ulasan</button>
          </div>
          <div class="m-sticky-foot">
            <button type="button" class="m-btn m-btn-primary" data-go="07">Mulai Masak (Panduan Langkah)</button>
          </div>`;
        break;
      }

      case "07": {
        const st = COOK_STEPS[state.cookStep];
        const pct = Math.round(((state.cookStep + 1) / COOK_STEPS.length) * 100);
        html = `
          <div class="m-scroll" style="gap:14px;">
            <div class="m-topbar">
              <button type="button" class="m-back" data-go="06">&times; Mode Masak</button>
              <span style="font-size:12px;font-weight:800;color:var(--accent);">Langkah ${state.cookStep + 1} dari ${COOK_STEPS.length}</span>
            </div>
            <div style="height:6px;border-radius:4px;background:var(--border);overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:var(--accent);"></div>
            </div>
            <div class="m-sub" style="font-weight:600;">Tumis Kangkung · ${state.portion} porsi</div>
            <h2 class="m-h1" style="font-size:24px;line-height:1.28;">${st.title}</h2>
            <div class="m-card">
              <div style="font-size:10px;font-weight:800;color:var(--muted);margin-bottom:6px;">BAHAN DI LANGKAH INI</div>
              <ul class="motif-ingredients" style="margin:0;">
                ${st.ings.map(([k, v]) => `<li><span>${k}</span><strong style="color:var(--accent);">${v}</strong></li>`).join("")}
              </ul>
            </div>
            <div class="m-card" style="background:var(--amber-soft);border-color:var(--amber);">
              <div style="font-size:10px;font-weight:800;color:var(--amber);">CATATAN PORSI BESAR</div>
              <p style="font-size:12.5px;margin:4px 0 0;">${st.tip}</p>
            </div>
            <div class="m-card" style="background:var(--sage-soft);border-color:var(--sage);">
              <div style="font-size:12px;font-weight:800;color:var(--sage);">${state.voicePlaying ? "● Sedang dibacakan (Panduan Suara Aktif)" : "○ Panduan Suara Dijeda"}</div>
              <div style="font-size:11.5px;margin-top:4px;">Layar tetap menyala: Aktif</div>
            </div>
          </div>
          <div class="m-sticky-foot">
            <button type="button" class="m-btn m-btn-secondary" data-cook-prev="1">Kembali</button>
            <button type="button" class="m-btn m-btn-subtle" data-voice-toggle="1">${state.voicePlaying ? "Jeda Suara" : "Putar Suara"}</button>
            <button type="button" class="m-btn m-btn-primary" data-cook-next="1">${state.cookStep === COOK_STEPS.length - 1 ? "Selesai" : "Lanjut"}</button>
          </div>`;
        break;
      }

      case "15":
        html = `
          <div class="m-scroll" style="justify-content:center;text-align:center;gap:14px;">
            <div><span class="m-chip is-sage">SEMUA LANGKAH SELESAI</span></div>
            <h2 class="m-h1" style="font-size:26px;">Masakan Siap Disajikan</h2>
            <p class="m-sub">Tumis Kangkung untuk ${state.portion} porsi selesai dimasak dengan panduan suara.</p>
            <div class="m-card" style="text-align:left;">
              <ul class="motif-ingredients" style="margin:0;">
                <li><span>Resep</span><strong>Tumis Kangkung</strong></li>
                <li><span>Jumlah Porsi</span><strong>${state.portion} porsi</strong></li>
                <li><span>Estimasi Biaya</span><strong>Rp ${(state.portion * 3000).toLocaleString("id-ID")}</strong></li>
              </ul>
            </div>
            <button type="button" class="m-btn m-btn-primary" data-go="16">Beri Ulasan &amp; Foto Masakan</button>
            <button type="button" class="m-btn m-btn-secondary" data-go="06">Kembali ke Detail Resep</button>
            <button type="button" class="m-btn m-btn-subtle" data-go="04">Kembali ke Beranda</button>
          </div>`;
        break;

      case "16":
        html = `
          <div class="m-scroll">
            <button type="button" class="m-back" data-go="15">&larr; Beri Ulasan</button>
            <h2 class="m-h1">Bagaimana hasil masakanmu?</h2>
            <p class="m-sub">Tumis Kangkung · ${state.portion} porsi</p>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">
              ${[1, 2, 3, 4, 5]
                .map(
                  (n) =>
                    `<button type="button" data-rate="${n}" style="height:44px;border-radius:10px;font-family:var(--serif);font-size:17px;font-weight:700;border:1px solid ${state.reviewRating === n ? "var(--accent)" : "var(--border-strong)"};background:${state.reviewRating === n ? "var(--accent)" : "#fff"};color:${state.reviewRating === n ? "#fff" : "var(--ink)"};">${n}</button>`
                )
                .join("")}
            </div>
            <div class="m-field"><label>Komentar</label><textarea rows="4" placeholder="Tulis pengalaman memasakmu..."></textarea></div>
            <div class="m-photo" style="height:82px;">+ Tambah Foto Hasil Masakan (opsional)</div>
          </div>
          <div class="m-sticky-foot">
            <button type="button" class="m-btn m-btn-primary" data-go="08">Kirim Ulasan</button>
          </div>`;
        break;

      case "08":
        html = `
          <div class="m-scroll">
            <button type="button" class="m-back" data-go="06">&larr; Ulasan &amp; Komentar</button>
            <div class="m-card" style="display:flex;align-items:center;gap:14px;">
              <div style="font-family:var(--serif);font-size:32px;font-weight:700;">4,5</div>
              <div>
                <div style="font-size:13px;font-weight:700;">28 ulasan (data wireflow)</div>
                <div class="m-sub">Ayam Kecap Rumahan</div>
              </div>
            </div>
            ${[
              ["Rahmat S. · 5/5", "Rasanya pas, kemarin coba untuk porsi 20 orang takarannya akurat."],
              ["Dila A. · 4/5", "Takarannya jelas, tinggal ikuti langkah suara di dapur."],
              ["Bangkit · 5/5", "Hemat banget dan estimasi biayanya sesuai belanja di pasar."],
            ]
              .map(
                ([nm, txt]) => `
                <div class="m-card">
                  <div style="font-size:12px;font-weight:700;">${nm}</div>
                  <p class="m-sub" style="margin-top:3px;">${txt}</p>
                </div>`
              )
              .join("")}
            <button type="button" class="m-btn m-btn-primary" data-go="16">Tulis Ulasan Kamu</button>
          </div>`;
        break;

      case "09":
        html = `
          <div class="m-scroll">
            <div class="m-topbar">
              <button type="button" class="m-back" data-go="04">&larr; Tulis Resep</button>
              <span style="font-size:11px;font-weight:700;color:var(--accent);">Tahap 1 dari 2</span>
            </div>
            <h2 class="m-h1">Bahan &amp; Takaran Jelas</h2>
            <div class="m-card" style="display:flex;justify-content:space-between;"><strong>Kangkung</strong><span style="color:var(--sage);font-weight:700;font-size:12px;">2 ikat · Lengkap</span></div>
            <div class="m-card" style="display:flex;justify-content:space-between;"><strong>Bawang Putih</strong><span style="color:var(--sage);font-weight:700;font-size:12px;">3 siung · Lengkap</span></div>
            <div class="m-card" style="border-color:var(--accent);">
              <div style="font-size:12.5px;font-weight:700;color:var(--accent);margin-bottom:8px;">Garam · Perlu dilengkapi</div>
              <div class="m-chip-row">
                <span class="m-chip is-active">1 sdt</span>
                <span class="m-chip">sdm</span>
                <span class="m-chip">gram</span>
                <span class="m-chip">siung</span>
              </div>
              <p style="font-size:11.5px;color:var(--sage);font-weight:600;margin:8px 0 0;">[x] Bumbu tidak dikali penuh saat porsi besar</p>
            </div>
            <div class="motif-budget" style="margin-top:0;">
              <span class="budget-label">Perkiraan Biaya / porsi</span>
              <strong style="font-size:14px;">Rp 3.000</strong>
            </div>
          </div>
          <div class="m-sticky-foot">
            <button type="button" class="m-btn m-btn-primary" data-go="10">Lanjut ke Langkah Memasak</button>
          </div>`;
        break;

      case "10":
        html = `
          <div class="m-scroll">
            <div class="m-topbar">
              <button type="button" class="m-back" data-go="09">&larr; Langkah: Tumis Kangkung</button>
              <span style="font-size:11px;font-weight:700;color:var(--accent);">Tahap 2 dari 2</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
              ${["Foto 1", "Foto 2", "Foto 3", "+ Foto"]
                .map((f) => `<div class="m-photo" style="height:54px;font-size:10px;">${f}</div>`)
                .join("")}
            </div>
            <div class="m-card"><div style="font-size:11px;font-weight:800;color:var(--accent);">Langkah 1</div><div style="font-size:12.5px;margin-top:2px;">Panaskan minyak, tumis bawang putih sampai harum.</div></div>
            <div class="m-card"><div style="font-size:11px;font-weight:800;color:var(--accent);">Langkah 2</div><div style="font-size:12.5px;margin-top:2px;">Masukkan kangkung, aduk cepat dengan api besar.</div></div>
            <div class="m-card" style="background:var(--accent-soft);border-color:var(--accent);">
              <div style="font-size:10px;font-weight:800;color:var(--accent);">CATAT LEWAT SUARA · AKTIF</div>
              <div style="font-size:12px;margin-top:4px;color:var(--sage);font-weight:700;">[Lengkap] Kecap Manis (3 sdm)</div>
              <div style="font-size:12px;margin-top:2px;color:var(--crimson);font-weight:700;">[Perlu angka] Garam · [Angka] [Satuan]</div>
            </div>
          </div>
          <div class="m-sticky-foot">
            <button type="button" class="m-btn m-btn-primary" data-go="11">Terbitkan Resep</button>
          </div>`;
        break;

      case "11":
        html = `
          <div class="m-scroll">
            <h2 class="m-h1">Statistik Penulis</h2>
            <p class="m-sub">Resep: Ayam Kecap Rumahan · [Data Prototipe]</p>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
              ${[
                ["Dilihat", "10", "var(--ink)"],
                ["Disimpan", "5", "var(--ink)"],
                ["Dimasak", "100", "var(--sage)"],
              ]
                .map(
                  ([k, v, c]) =>
                    `<div class="m-card"><div class="m-sub" style="font-size:11px;">${k}</div><div style="font-family:var(--serif);font-size:22px;font-weight:700;color:${c};">${v}</div></div>`
                )
                .join("")}
            </div>
            <div class="m-card">
              <div style="font-size:12.5px;font-weight:700;margin-bottom:10px;">Berapa kali resep dimasak minggu ini?</div>
              <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:96px;">
                ${[
                  ["Sen", 34, false],
                  ["Sel", 48, false],
                  ["Rab", 42, false],
                  ["Kam", 64, false],
                  ["Jum", 56, false],
                  ["Sab", 86, true],
                  ["Min", 78, true],
                ]
                  .map(
                    ([d, h, hi]) =>
                      `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:100%;height:${h}px;border-radius:4px;background:${hi ? "var(--accent)" : "var(--border-strong)"};"></div><span style="font-size:10px;color:var(--muted);">${d}</span></div>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="m-card" style="background:var(--sage-soft);border-color:var(--sage);">
              <div style="font-size:10px;font-weight:800;color:var(--sage);">LENCANA PENULIS</div>
              <div style="font-size:12px;font-weight:700;margin-top:2px;">Takaran Jelas · 100% resep memiliki satuan &amp; biaya</div>
            </div>
            <button type="button" class="m-btn m-btn-secondary" data-go="08">Lihat Semua Komentar (28)</button>
          </div>
          ${renderNav("Statistik")}`;
        break;

      case "12":
        html = `
          <div class="m-scroll">
            <h2 class="m-h1">Koleksi Saya</h2>
            <div class="portion-tabs" style="grid-template-columns:repeat(3,1fr);">
              ${["Tersimpan", "Resep Saya", "Disalin"]
                .map(
                  (t) =>
                    `<button type="button" class="portion-btn ${state.koleksiTab === t ? "is-active" : ""}" data-ktab="${t}">${t}</button>`
                )
                .join("")}
            </div>
            <div class="m-card" data-go="06" style="cursor:pointer;display:flex;gap:10px;align-items:center;">
              <img src="assets/menus/ayam-kecap.jpg" alt="Ayam Kecap Rumahan" loading="lazy" style="width:56px;height:56px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;" />
              <div>
                <div class="m-h2">Ayam Kecap Rumahan</div>
                <p class="m-sub">Rp 9.000 / porsi · ${state.koleksiTab}</p>
                <div style="font-size:11px;font-weight:700;color:var(--sage);margin-top:2px;">5 porsi terakhir</div>
              </div>
            </div>
            <div class="m-card" data-go="06" style="cursor:pointer;display:flex;gap:10px;align-items:center;">
              <img src="assets/menus/tumis-kangkung.jpg" alt="Tumis Kangkung" loading="lazy" style="width:56px;height:56px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;" />
              <div>
                <div class="m-h2">Tumis Kangkung</div>
                <p class="m-sub">Rp 3.000 / porsi · Disalin dari [Penulis Asli]</p>
                <div style="font-size:11px;font-weight:700;color:var(--sage);margin-top:2px;">20 porsi terakhir</div>
              </div>
            </div>
          </div>
          ${renderNav("Koleksi")}`;
        break;

      case "17":
        html = `
          <div class="m-scroll">
            <h2 class="m-h1">Profil Pengguna</h2>
            <div class="m-card" style="display:flex;align-items:center;gap:12px;">
              <div style="width:48px;height:48px;border-radius:24px;background:var(--subtle);border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-weight:700;">AA</div>
              <div>
                <div style="font-weight:700;font-size:14px;">Abdul Aziz</div>
                <div class="m-sub" style="font-size:11.5px;">a123z4i6z@gmail.com</div>
                <div class="m-sub">4 Resep Terbit · 12 Tersimpan</div>
              </div>
            </div>
            ${[
              ["Tulis Resep Baru", "09", "var(--ink)"],
              ["Statistik Penulis", "11", "var(--ink)"],
              ["Koleksi Saya", "12", "var(--ink)"],
              ["Keluar Akun", "01", "var(--crimson)"],
            ]
              .map(
                ([lbl, go, col]) =>
                  `<button type="button" data-go="${go}" class="m-card" style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:${col};"><span>${lbl}</span><span>&rarr;</span></button>`
              )
              .join("")}
          </div>
          ${renderNav("Profil")}`;
        break;
    }

    vp.innerHTML = html;

    // Bind interactive actions inside current phone screen
    vp.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => {
        state.screen = el.getAttribute("data-go");
        renderScreen();
      });
    });
    vp.querySelectorAll("[data-proto-portion]").forEach((el) => {
      el.addEventListener("click", () => {
        state.portion = Number(el.getAttribute("data-proto-portion"));
        renderScreen();
      });
    });
    vp.querySelectorAll("[data-tool]").forEach((el) => {
      el.addEventListener("click", () => {
        state.toolFilter = el.getAttribute("data-tool");
        renderScreen();
      });
    });
    vp.querySelectorAll("[data-sort]").forEach((el) => {
      el.addEventListener("click", () => {
        state.sortBy = el.getAttribute("data-sort");
        renderScreen();
      });
    });
    vp.querySelectorAll("[data-rate]").forEach((el) => {
      el.addEventListener("click", () => {
        state.reviewRating = Number(el.getAttribute("data-rate"));
        renderScreen();
      });
    });
    vp.querySelectorAll("[data-ktab]").forEach((el) => {
      el.addEventListener("click", () => {
        state.koleksiTab = el.getAttribute("data-ktab");
        renderScreen();
      });
    });
    const prevBtn = vp.querySelector("[data-cook-prev]");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.cookStep > 0) {
          state.cookStep -= 1;
          renderScreen();
        } else {
          state.screen = "06";
          renderScreen();
        }
      });
    }
    const nextBtn = vp.querySelector("[data-cook-next]");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.cookStep < COOK_STEPS.length - 1) {
          state.cookStep += 1;
          renderScreen();
        } else {
          state.screen = "15";
          renderScreen();
        }
      });
    }
    const voiceBtn = vp.querySelector("[data-voice-toggle]");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", () => {
        state.voicePlaying = !state.voicePlaying;
        renderScreen();
      });
    }
  }

  // Build 17-Screen Jump Navigator Sidebar
  const navList = document.getElementById("screen-nav-list");
  navList.innerHTML = SCREENS.map(
    (s) =>
      `<button type="button" class="screen-nav-btn" data-screen-id="${s.id}">${s.title}</button>`
  ).join("");
  navList.querySelectorAll(".screen-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.screen = btn.getAttribute("data-screen-id");
      renderScreen();
    });
  });

  document.getElementById("proto-reset-btn").addEventListener("click", () => {
    state.screen = "01";
    renderScreen();
  });

  // Scroll Progress Bar
  const progressBar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = h.scrollHeight - h.clientHeight > 0
      ? (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100
      : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // Theme Toggle (Dark Studio <-> Light Paper)
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    const htmlEl = document.documentElement;
    const isDark = htmlEl.getAttribute("data-theme") !== "light";
    htmlEl.setAttribute("data-theme", isDark ? "light" : "dark");
    themeBtn.textContent = isDark ? "Mode Gelap" : "Mode Terang";
  });

  // 3-Mode Prototype Tab Switcher
  const protoPanels = {
    local: document.getElementById("proto-panel-local"),
    demo: document.getElementById("proto-panel-demo"),
    figma: document.getElementById("proto-panel-figma"),
  };
  document.querySelectorAll("[data-proto-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-proto-tab");
      document.querySelectorAll("[data-proto-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      Object.entries(protoPanels).forEach(([k, el]) => el.classList.toggle("is-hidden", k !== target));
    });
  });

  // Live Mini-Demo: Portion & Budget Calculator (1..50 portions)
  const DEMO_RECIPES = {
    ayam: {
      title: "Ayam Kecap Rumahan",
      img: "assets/menus/ayam-kecap.jpg",
      perPortion: 9000,
      calc: (p) => [
        ["Ayam potong", `${p * 100 >= 1000 ? (p * 0.1).toFixed(1).replace(".0", "") + " kg" : p * 100 + " g"}`],
        ["Kecap manis", `${Math.max(1, Math.round(p * 0.55))} sdm`],
        ["Bawang putih", `${Math.max(1, Math.round(p * 0.75))} siung`],
        ["Garam (skala non-linear)", `${(0.25 + Math.sqrt(p) * 0.65).toFixed(1)} sdt`],
      ],
      tip: (p) => p >= 20 ? "Porsi besar: tambahkan garam bertahap dan cicipi tiap 5 menit." : "Cocok dimasak menggunakan 1 wajan rumahan.",
    },
    kangkung: {
      title: "Tumis Kangkung Hemat",
      img: "assets/menus/tumis-kangkung.jpg",
      perPortion: 3000,
      calc: (p) => [
        ["Kangkung segar", `${Math.max(1, Math.ceil(p * 0.5))} ikat`],
        ["Bawang putih", `${Math.max(2, Math.round(p * 0.6))} siung`],
        ["Saus tiram", `${Math.max(1, Math.round(p * 0.4))} sdm`],
        ["Garam (skala non-linear)", `${(0.2 + Math.sqrt(p) * 0.5).toFixed(1)} sdt`],
      ],
      tip: (p) => p >= 20 ? "Masukkan kangkung bertahap agar api besar tetap merata." : "Siap saji dalam 10 menit.",
    },
    nasgor: {
      title: "Nasi Goreng Telur",
      img: "assets/menus/nasi-goreng.jpg",
      perPortion: 6000,
      calc: (p) => [
        ["Nasi putih dingin", `${p} piring`],
        ["Telur ayam", `${p} butir`],
        ["Kecap manis", `${Math.max(1, Math.round(p * 0.6))} sdm`],
        ["Garam (skala non-linear)", `${(0.25 + Math.sqrt(p) * 0.55).toFixed(1)} sdt`],
      ],
      tip: (p) => p >= 15 ? "Untuk porsi besar, bagi menjadi 2 kloter penggorengan." : "Hemat untuk sarapan atau makan malam kos.",
    },
  };

  let demoRecipeKey = "ayam";
  let demoPortion = 5;

  function renderDemo() {
    const r = DEMO_RECIPES[demoRecipeKey];
    document.getElementById("demo-portion-val").textContent = `${demoPortion} porsi`;
    document.getElementById("demo-out-title").textContent = r.title;
    const outImg = document.getElementById("demo-out-img");
    if (outImg) {
      outImg.src = r.img;
      outImg.alt = r.title;
    }
    document.getElementById("demo-out-sub").textContent = `Total Belanja (${demoPortion} porsi)`;
    document.getElementById("demo-out-total").textContent = `Rp ${(r.perPortion * demoPortion).toLocaleString("id-ID")}`;
    document.getElementById("demo-out-per").textContent = `Rp ${r.perPortion.toLocaleString("id-ID")} / porsi`;
    document.getElementById("demo-out-list").innerHTML = r
      .calc(demoPortion)
      .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
      .join("");
    document.getElementById("demo-out-tip").textContent = r.tip(demoPortion);
  }

  document.querySelectorAll("[data-demo-recipe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      demoRecipeKey = btn.getAttribute("data-demo-recipe");
      document.querySelectorAll("[data-demo-recipe]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDemo();
    });
  });

  const rangeEl = document.getElementById("demo-portion-range");
  rangeEl.addEventListener("input", () => {
    demoPortion = Number(rangeEl.value);
    renderDemo();
  });
  document.querySelectorAll("[data-demo-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      demoPortion = Number(btn.getAttribute("data-demo-quick"));
      rangeEl.value = demoPortion;
      renderDemo();
    });
  });
  renderDemo();

  // Lazy Figma Embed Loader
  const loadFigmaBtn = document.getElementById("load-figma-btn");
  loadFigmaBtn.addEventListener("click", () => {
    const wrap = document.getElementById("figma-frame-wrap");
    wrap.innerHTML = `<iframe title="Figma Takar Prototype" style="width:100%;height:540px;border:0;" src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2FEtORdvj5yRuz7avfIrm8Uv" allowfullscreen></iframe>`;
    loadFigmaBtn.textContent = "Embed Dimuat";
    loadFigmaBtn.disabled = true;
  });

  // Copy Email Button
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    const st = document.getElementById("copy-email-status");
    try {
      await navigator.clipboard.writeText("a123z4i6z@gmail.com");
      st.textContent = "Tersalin!";
    } catch {
      st.textContent = "a123z4i6z@gmail.com";
    }
    setTimeout(() => { st.textContent = "Salin"; }, 2000);
  });

  renderScreen();
})();
