(() => {
  const S = window.SITE, D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Tema ---------- */
  const saved = (() => { try { return localStorage.getItem("tema"); } catch { return null; } })();
  if (saved) document.documentElement.dataset.theme = saved;
  const isDark = () => document.documentElement.dataset.theme === "dark";

  const lineIcon = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const icons = {
    menu: lineIcon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: lineIcon('<path d="m6 6 12 12M6 18 18 6"/>'),
    download: lineIcon('<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'),
    pin: lineIcon('<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>'),
    web: lineIcon('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20m-15 4-2 2 2 2m6-4 2 2-2 2"/>'),
    design: lineIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18m-11 0v12"/>'),
    camera: lineIcon('<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>'),
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>'
  };

  /* ---------- Header & footer ---------- */
  const brand = `<img src="favicon.svg" alt="" width="34" height="34"><span>${esc(S.nama.split(" ").slice(0, 2).join(" "))}</span>`;
  const downloadLink = () => `<a class="button primary" href="${esc(S.cv)}" download>${icons.download} Unduh CV</a>`;
  const nav = [["proyek", "Proyek"], ["uiux", "UI/UX"], ["media", "Foto dan video"], ["tentang", "Tentang dan Kontak"]];
  const header = document.createElement("header");
  header.className = "bar";
  header.innerHTML = `
    <a class="skip" href="#main">Lewati ke konten</a>
    <div class="wrap bar-in">
      <a class="brand" href="index.html" aria-label="${esc(S.nama)}, ke beranda">${brand}</a>
      <nav class="nav" id="navigasi" aria-label="Utama">${nav.map(([k, l]) => `<a href="${k}.html"${page === k ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
      <button class="theme" type="button" aria-label="Ganti tema"></button>
      <button class="menu-toggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="navigasi">${icons.menu}</button>
    </div>`;
  document.body.prepend(header);
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  let ticking = false;
  const syncScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--scroll", max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    header.classList.toggle("scrolled", y > 8);
    ticking = false;
  };
  syncScroll();
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(syncScroll);
    }
  }, { passive: true });
  const menu = $(".menu-toggle", header);
  const setMenu = (open) => {
    $(".nav", header).classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menu.innerHTML = open ? icons.close : icons.menu;
  };
  menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") === "false");
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  const tbtn = $(".theme", header);
  const paintTheme = () => {
    tbtn.innerHTML = isDark() ? icons.sun : icons.moon;
    tbtn.setAttribute("aria-label", isDark() ? "Pakai tema terang" : "Pakai tema gelap");
  };
  paintTheme();
  tbtn.addEventListener("click", () => {
    tbtn.classList.add("spinning");
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("tema", next); } catch {}
    paintTheme();
    setTimeout(() => tbtn.classList.remove("spinning"), 380);
  });

  const sosial = Object.entries(S.sosial).filter(([, u]) => u);
  const footer = document.createElement("footer");
  footer.className = "foot";
  footer.innerHTML = `
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a class="foot-name" href="index.html">${esc(S.nama)}</a>
        <div class="foot-tagline">
          <img src="favicon.svg" alt="" width="40" height="40">
          <p class="about">Proyek web, desain UI/UX, fotografi, dan video dari ${esc(S.lokasi)}.</p>
        </div>
      </div>
      <nav aria-labelledby="footer-site">
        <h2 id="footer-site">Halaman</h2>
        <ul>
          <li><a href="index.html">Beranda</a></li>
          ${nav.map(([k, l]) => `<li><a href="${k}.html">${l}</a></li>`).join("")}
        </ul>
      </nav>
      <nav aria-labelledby="footer-elsewhere">
        <h2 id="footer-elsewhere">Tautan</h2>
        <ul>
          ${S.email ? `<li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>` : ""}
          ${sosial.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${cap(n)}<span class="visually-hidden"> (buka di tab baru)</span></a></li>`).join("")}
          ${!S.email && !sosial.length ? `<li><a href="tentang.html#kontak">Detail kontak</a></li>` : ""}
        </ul>
      </nav>
      <nav aria-labelledby="footer-more">
        <h2 id="footer-more">Lainnya</h2>
        <ul>
          <li><a href="${esc(S.cv)}" download>Unduh CV</a></li>
          <li><a href="proyek.html#unggulan">Proyek unggulan</a></li>
          <li><a href="uiux.html">Studi kasus UI/UX</a></li>
          <li><a href="media.html#foto">Galeri foto</a></li>
        </ul>
      </nav>
      <div class="foot-legal">
        <small>© ${new Date().getFullYear()} ${esc(S.nama)}.</small>
        <small>${esc(S.lokasi)}</small>
      </div>
    </div>`;
  document.body.append(footer);

  /* ---------- Komponen ---------- */
  const emptyNote = (message) => `<p class="empty-note">${esc(message)}</p>`;

  const videoCard = (v, i) => `
    <figure class="vcard">
      <button type="button" data-v="${i}" aria-label="Putar video: ${esc(v.judul)}">
        <div class="thumb"><img src="${esc(v.thumb)}" alt="" width="1280" height="720" loading="lazy">
          <span class="play">${icons.play}</span>${v.durasi ? `<span class="dur">${esc(v.durasi)}</span>` : ""}</div>
        <h3>${esc(v.judul)}</h3>
      </button>
      <p>${esc(v.deskripsi)}</p>
    </figure>`;

  const filterBar = (list, key, onChange) => {
    const cats = ["Semua", ...new Set(list.map((x) => x[key]).filter(Boolean))];
    const box = document.createElement("div");
    box.className = "filters";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Filter");
    box.innerHTML = cats.map((c, i) => `<button class="chip" type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $$("button", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
      onChange(b.textContent === "Semua" ? null : b.textContent);
    });
    return box;
  };

  const workLinks = (item) => {
    const entries = [...(item.tautan || []), item.website, { label: "Buka prototipe", url: item.prototipe }];
    const result = [];
    for (const entry of entries) {
      const url = (typeof entry === "string" ? entry : entry?.url)?.trim();
      if (!url || result.some((link) => link.url === url)) continue;
      result.push({ url, label: entry.label || "Buka website" });
    }
    return result;
  };

  const links = (arr) => (arr && arr.length)
    ? `<ul class="buttons">${arr.map((l, i) => `<li><a class="chip ${i === 0 ? "lead" : "tonal"}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}<span class="visually-hidden"> (buka di tab baru)</span></a></li>`).join("")}</ul>` : "";

  /* ---------- Lightbox foto ---------- */
  let lb, lbIndex = 0, lbList = D.foto;
  const openPhoto = (i, list = D.foto) => {
    lbList = list; lbIndex = i;
    if (!lb) {
      lb = document.createElement("dialog");
      lb.setAttribute("aria-label", "Penampil foto");
      lb.innerHTML = `<div class="dlg"><div class="dlg-stage">
          <button class="ctl close" type="button" aria-label="Tutup">✕</button>
          <button class="ctl prev" type="button" aria-label="Foto sebelumnya">←</button>
          <img alt=""><button class="ctl next" type="button" aria-label="Foto berikutnya">→</button></div>
        <div class="dlg-cap"><p></p></div></div>`;
      document.body.append(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.matches(".dlg")) lb.close(); });
      $(".close", lb).onclick = () => lb.close();
      $(".prev", lb).onclick = () => step(-1);
      $(".next", lb).onclick = () => step(1);
      lb.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      });
    }
    paint();
    lb.showModal();
  };
  const step = (d) => {
    lbIndex = (lbIndex + d + lbList.length) % lbList.length;
    const img = $("img", lb);
    if (reduce) { paint(); return; }
    img.classList.add("swapping");
    setTimeout(() => {
      paint();
      requestAnimationFrame(() => img.classList.remove("swapping"));
    }, 150);
  };
  const paint = () => {
    const f = lbList[lbIndex];
    const img = $("img", lb);
    img.src = f.src; img.alt = f.alt || f.judul;
    $("p", lb).textContent = [f.judul, f.kategori, f.lokasi, f.tahun].filter(Boolean).join(" — ") + `  (${lbIndex + 1} dari ${lbList.length})`;
  };

  /* ---------- Modal video ---------- */
  let vm;
  const openVideo = (v) => {
    if (!vm) {
      vm = document.createElement("dialog");
      vm.setAttribute("aria-label", "Pemutar video");
      vm.innerHTML = `<div class="dlg"><div class="dlg-stage"><button class="ctl close" type="button" aria-label="Tutup">✕</button><div class="slot"></div></div><div class="dlg-cap"><p></p></div></div>`;
      document.body.append(vm);
      const close = () => vm.close();
      $(".close", vm).onclick = close;
      vm.addEventListener("click", (e) => { if (e.target === vm || e.target.matches(".dlg")) close(); });
      vm.addEventListener("close", () => { $(".slot", vm).innerHTML = ""; });
    }
    const slot = $(".slot", vm);
    if (v.youtube) slot.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0" title="${esc(v.judul)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    else if (v.file) slot.innerHTML = `<video src="${esc(v.file)}" controls autoplay playsinline></video>`;
    else slot.innerHTML = `<div class="dlg-note">Video ini belum tersedia.</div>`;
    $("p", vm).textContent = [v.judul, v.kategori, v.tahun].filter(Boolean).join(" — ");
    vm.showModal();
  };

  /* ---------- Per halaman ---------- */
  if (page === "home") {
    const words = S.nama.trim().split(/\s+/);
    const surname = document.createElement("em");
    surname.textContent = words.pop() + ".";
    $("#nama").replaceChildren(words.join(" ") + " ", surname);
    $("#hero-lede").textContent = S.tagline;
    $("#foto-profil").src = S.fotoProfil;
    $("#foto-profil").alt = S.nama;
    $(".portrait-initials").textContent = S.nama.split(" ").slice(0, 2).map((word) => word[0]).join("");
    $(".location").innerHTML = icons.pin + esc(S.lokasi);
    $("#download-cv").outerHTML = downloadLink();

    const collections = [
      ["proyek.html", "web", "Pengembangan web", "Aplikasi, sistem informasi, dan eksperimen."],
      ["uiux.html", "design", "Desain UI/UX", "Alur pengguna, antarmuka, dan prototipe."],
      ["media.html", "camera", "Foto dan video", "Fotografi, dokumentasi, dan editing."]
    ];
    $("#koleksi").innerHTML = collections.map(([url, icon, name, summary]) => `
      <a class="work-link" href="${url}"><span class="symbol">${icons[icon]}</span>
        <span><strong>${name}</strong><small>${summary}</small></span>
      </a>`).join("");

    const portraitBox = $(".portrait");
    const portraitPrint = $(".portrait-print");
    if (!reduce && portraitBox && portraitPrint && matchMedia("(hover: hover)").matches) {
      portraitBox.addEventListener("pointermove", (e) => {
        const r = portraitPrint.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        portraitPrint.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        portraitPrint.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        portraitPrint.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        portraitPrint.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
      portraitBox.addEventListener("pointerleave", () => {
        portraitPrint.style.setProperty("--rx", "0deg");
        portraitPrint.style.setProperty("--ry", "0deg");
      });
    }
  }

  if (page === "proyek") {
    if (!D.proyek.length) $(".page").insertAdjacentHTML("afterbegin", emptyNote("Belum ada proyek yang dipublikasikan."));
    const monogram = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    const calIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2v2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3V2h-2v2H9V2H7zm13 8v10H4V10h16z"/></svg>';
    const feat = D.proyek.filter((p) => p.unggulan);
    $("#unggulan").innerHTML = feat.map((p, i) => `
      <li><article class="card feature${i % 2 ? " flip" : ""}" id="${esc(p.id)}" aria-labelledby="h-${esc(p.id)}">
        <div class="about">
          <header>
            <span class="project-mark" aria-hidden="true">${esc(monogram(p.nama))}</span>
            <h2 id="h-${esc(p.id)}">${esc(p.nama)}</h2>
          </header>
          <div class="copy">
            <p class="blurb">${esc(p.singkat)}</p>
            ${p.deskripsi ? `<p>${esc(p.deskripsi)}</p>` : ""}
          </div>
          <div class="facts">
            ${p.tahun ? `<span class="meta-item">${calIcon}<span>${esc(p.tahun)}</span></span>` : ""}
            ${(p.teknologi || []).map((t) => `<span class="meta-item"><span class="meta-dot" aria-hidden="true"></span><span>${esc(t)}</span></span>`).join("")}
          </div>
          ${links(workLinks(p))}
        </div>
        ${p.gambar?.length ? `<div class="stage"><div class="carousel" role="region" aria-roledescription="carousel" aria-label="Tangkapan layar ${esc(p.nama)}" data-id="${esc(p.id)}">
          <div class="track">
            ${p.gambar.map((g, gi) => `<img src="${esc(g.src)}" alt="${esc(g.alt)}" width="1280" height="800" loading="${i === 0 && gi === 0 ? "eager" : "lazy"}">`).join("")}
          </div>
          <div class="carousel-foot">
            <span class="carousel-cap" aria-live="polite">${esc(p.gambar[0].cap || p.gambar[0].alt)}</span>
            ${p.gambar.length > 1 ? `<div class="dots">${p.gambar.map((_, gi) => `<button type="button" data-idx="${gi}" aria-label="Tampilkan tangkapan layar ${gi + 1}" aria-current="${gi === 0 ? "true" : "false"}"></button>`).join("")}</div>` : ""}
          </div>
        </div></div>` : ""}
      </article></li>`).join("");

    $$(".carousel", $("#unggulan")).forEach((car) => {
      const track = $(".track", car);
      const dots = $$(".dots button", car);
      const capEl = $(".carousel-cap", car);
      const p = D.proyek.find((x) => x.id === car.dataset.id);
      if (!track || !p?.gambar?.length) return;

      const setActive = (idx) => {
        dots.forEach((d, di) => d.setAttribute("aria-current", di === idx ? "true" : "false"));
        const g = p.gambar[idx];
        if (capEl && g) capEl.textContent = g.cap || g.alt || "";
      };

      car.addEventListener("click", (e) => {
        const b = e.target.closest(".dots button");
        if (!b) return;
        const idx = +b.dataset.idx;
        track.scrollTo({ left: idx * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
        setActive(idx);
      });

      let scrollTimer;
      track.addEventListener("scroll", () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const w = track.clientWidth || 1;
          const idx = Math.max(0, Math.min(p.gambar.length - 1, Math.round(track.scrollLeft / w)));
          setActive(idx);
        }, 60);
      }, { passive: true });
    });

    const groups = {};
    D.proyek.filter((p) => !p.unggulan).forEach((p) => { (groups[p.kelompok || "Proyek lainnya"] ||= []).push(p); });
    $("#kelompok").innerHTML = Object.entries(groups).map(([nama, arr]) => `
      <section class="card flush" aria-labelledby="g-${esc(nama)}">
        <div class="card-head"><h2 id="g-${esc(nama)}">${esc(nama)}</h2></div>
        <ul class="compact" role="list">${arr.map((p) => {
          const [primary, ...otherLinks] = workLinks(p);
          const inner = `
            <span class="mark" aria-hidden="true">${esc(monogram(p.nama))}</span>
            <span class="title">${esc(p.nama)}</span>
            ${p.tahun ? `<span class="year">${esc(p.tahun)}</span>` : "<span></span>"}
            <span class="blurb">${esc(p.singkat)}</span>
            ${(p.teknologi || []).length ? `<span class="meta">${p.teknologi.map((t) => `<span class="meta-item"><span class="meta-dot" aria-hidden="true"></span><span>${esc(t)}</span></span>`).join("")}</span>` : ""}`;
          return `<li>${primary ? `<a class="compact-row" href="${esc(primary.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div class="compact-row">${inner}</div>`}${links(otherLinks)}</li>`;
        }).join("")}</ul>
      </section>`).join("");
  }

  if (page === "uiux") {
    if (!D.uiux.length) $("#kasus").insertAdjacentHTML("beforebegin", emptyNote("Belum ada studi kasus yang dipublikasikan."));
    $("#kasus").innerHTML = D.uiux.map((u) => `
      <article class="card case" id="${esc(u.id)}" aria-labelledby="h-${esc(u.id)}">
        <div class="about">
          <h2 id="h-${esc(u.id)}" style="font-size:clamp(1.7rem,1.3rem + 1.4vw,2.5rem)">${esc(u.nama)}</h2>
          <p class="blurb">${esc(u.ringkasan)}</p>
          <p class="facts">${esc([u.jenis, u.peran, (u.alat || []).join(", "), u.durasi].filter(Boolean).join(" — "))}</p>
          ${links(workLinks(u))}
        </div>
        <div class="stage"><div class="screens" tabindex="0" role="group" aria-label="Layar desain ${esc(u.nama)}">
          ${(u.layar || []).map((l) => `<img src="${esc(l.src)}" alt="${esc(l.alt)}" width="${l.w}" height="${l.h}" loading="lazy" class="${l.h > l.w ? "tall" : "wide"}">`).join("")}
        </div></div>
        <div class="case-cols">
          <div><h3>Masalah</h3><p>${esc(u.masalah)}</p></div>
          <div><h3>Solusi</h3><p>${esc(u.solusi)}</p></div>
          <div><h3>Hasil</h3><p>${esc(u.hasil)}</p></div>
        </div>
      </article>`).join("");
  }

  if (page === "media") {
    const g = $("#galeri"), vg = $("#daftar");
    g.innerHTML = D.foto.map((f, i) => `
      <figure><button type="button" data-i="${i}" aria-label="Buka foto: ${esc(f.judul)}">
        <img src="${esc(f.src)}" alt="${esc(f.alt || f.judul)}" width="${f.w}" height="${f.h}" loading="lazy"></button>
        <figcaption><span>${esc(f.judul)}</span><span>${esc(f.lokasi || f.kategori)}</span></figcaption></figure>`).join("");
    g.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (b) openPhoto(+b.dataset.i, D.foto);
    });
    vg.innerHTML = D.video.map(videoCard).join("");
    vg.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (b) openVideo(D.video[+b.dataset.v]);
    });
    const secs = { Foto: $("#foto"), Video: $("#video") };
    const bar = filterBar([{ t: "Foto" }, { t: "Video" }], "t", (t) => {
      Object.entries(secs).forEach(([k, el]) => { el.hidden = !!t && t !== k; });
    });
    if (D.foto.length && D.video.length) $("#filter-slot").append(bar);
    secs.Foto.hidden = !D.foto.length;
    secs.Video.hidden = !D.video.length;
    if (!D.foto.length && !D.video.length) $("#filter-slot").innerHTML = emptyNote("Belum ada foto atau video yang dipublikasikan.");
    const want = location.hash.slice(1);
    if (D.foto.length && D.video.length && (want === "foto" || want === "video")) {
      const label = want === "foto" ? "Foto" : "Video";
      $$("button", bar).find((b) => b.textContent === label).click();
    }
  }

  if (page === "tentang") {
    const c = $("#kontak-list");
    const items = [];
    if (S.email) items.push(`<li><a class="list-row static" href="mailto:${esc(S.email)}"><span><span class="t">Email</span><br><span class="b">${esc(S.email)}</span></span></a></li>`);
    sosial.forEach(([n, u]) => items.push(`<li><a class="list-row static" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span><span class="t">${cap(n)}</span><br><span class="b">${esc(u.replace(/^https?:\/\/(www\.)?/, ""))}</span></span></a></li>`));
    c.innerHTML = items.length ? items.join("") : `<li class="card-pad"><p class="contact-note">Detail kontak tersedia di CV saya.</p>${downloadLink()}</li>`;

    const form = $("#form"), note = $("#form-note");
    if (!S.email) form.closest("section").hidden = true;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const body = `${f.get("pesan")}\n\n— ${f.get("nama")}`;
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("[" + f.get("topik") + "] dari " + f.get("nama"))}&body=${encodeURIComponent(body)}`;
      note.textContent = "Aplikasi email Anda akan terbuka dengan pesan ini. Kirim dari sana.";
    });
  }
  // Animasi berurutan saat elemen masuk layar. Konten tetap aman jika animasi dimatikan.
  if (!reduce && "IntersectionObserver" in window) {
    const targets = $$(".index-head, .work-link, .card, .empty-note, .masonry figure, .vcard, .cols > div, .list > li, .compact > li");
    const groups = new Map();
    targets.forEach((el) => {
      const parent = el.parentElement;
      const idx = groups.get(parent) || 0;
      groups.set(parent, idx + 1);
      el.style.setProperty("--delay", `${Math.min(idx * 65, 360)}ms`);
      el.classList.add("reveal-ready");
    });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        entry.target.classList.remove("reveal-ready");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    targets.forEach((el) => observer.observe(el));
  }
})();
