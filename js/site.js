(() => {
  const S = window.SITE, D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cap = (s) => ({ github: "GitHub", linkedin: "LinkedIn" }[s] || s.charAt(0).toUpperCase() + s.slice(1));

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
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>'
  };

  /* ---------- Header & footer ---------- */
  const brand = `<img src="favicon.svg" alt="" width="34" height="34"><span>${esc(S.nama.split(" ").slice(0, 2).join(" "))}</span>`;
  const downloadLink = () => `<a class="button primary" href="${esc(S.cv)}" download>${icons.download} Unduh CV</a>`;
  const nav = [["proyek", "Proyek"], ["uiux", "UI/UX"], ["tentang", "Kontak"]];
  const header = document.createElement("header");
  header.className = "bar";
  header.innerHTML = `
    <a class="skip" href="#main">Lewati ke konten</a>
    <div class="wrap bar-in">
      <a class="brand" href="index.html" aria-label="${esc(S.nama)}, ke beranda">${brand}</a>
      <nav class="nav" id="navigasi" aria-label="Utama">${nav.map(([k, l]) => `<a href="${k}.html${k === "tentang" ? "#kontak" : ""}"${page === k ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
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
          <p class="about">Proyek web dan desain antarmuka dari ${esc(S.lokasi)}.</p>
        </div>
      </div>
      <nav aria-labelledby="footer-site">
        <h2 id="footer-site">Halaman</h2>
        <ul>
          <li><a href="index.html">Beranda</a></li>
          ${nav.map(([k, l]) => `<li><a href="${k}.html${k === "tentang" ? "#kontak" : ""}">${l}</a></li>`).join("")}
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
      ["uiux.html", "design", "Desain UI/UX", "Alur pengguna, antarmuka, dan prototipe."]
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
    const gallery = (project) => {
      const images = project.gambar || [];
      if (!images.length) return "";
      return `<div class="carousel" role="region" aria-label="Galeri ${esc(project.nama)}">
        <div class="track" tabindex="0" aria-label="Tangkapan layar ${esc(project.nama)}">
          ${images.map((g) => `<img src="${esc(g.src)}" alt="${esc(g.alt || g.cap || project.nama)}" data-caption="${esc(g.cap || g.alt || project.nama)}" loading="lazy">`).join("")}
        </div>
        <div class="carousel-foot">
          <span class="carousel-cap" aria-live="polite"></span>
          ${images.length > 1 ? `<div class="pager">
            <button type="button" data-step="-1" aria-label="Gambar sebelumnya">‹</button>
            <span class="page-count"></span>
            <button type="button" data-step="1" aria-label="Gambar berikutnya">›</button>
          </div>` : ""}
        </div>
      </div>`;
    };

    const enableGallery = (car) => {
      const track = $(".track", car);
      const slides = $$("img", track);
      const counter = $(".page-count", car);
      const caption = $(".carousel-cap", car);
      let active = 0;
      function select(index) {
        active = index;
        caption.textContent = slides[index].dataset.caption;
        if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
      }
      function move(step) {
        const next = (active + step + slides.length) % slides.length;
        select(next);
        track.scrollTo({ left: next * track.clientWidth, behavior: "instant" });
      }
      car.addEventListener("click", (e) => {
        const button = e.target.closest("[data-step]");
        if (button) move(Number(button.dataset.step));
      });
      car.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      });
      track.addEventListener("scroll", () => {
        if (!track.clientWidth) return;
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (index !== active && slides[index]) select(index);
      }, { passive: true });
      select(0);
    };

    const facts = (project) => `<p class="project-facts">${[project.tahun, ...(project.teknologi || [])].filter(Boolean).map(esc).join(" · ")}</p>`;
    const featured = D.proyek.filter((p) => p.unggulan);
    $("#unggulan").innerHTML = featured.map((p) => `
      <li><article class="card feature" id="${esc(p.id)}">
        ${gallery(p)}
        <div class="about">
          <h2>${esc(p.nama)}</h2>
          <p class="blurb">${esc(p.singkat)}</p>
          ${p.deskripsi ? `<p>${esc(p.deskripsi)}</p>` : ""}
          ${facts(p)}
          ${links(workLinks(p))}
        </div>
      </article></li>`).join("");
    $$(".carousel", $("#unggulan")).forEach(enableGallery);

    const groups = new Map();
    for (const p of D.proyek.filter((project) => !project.unggulan)) {
      const name = p.kelompok || "Proyek lainnya";
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(p);
    }
    $("#kelompok").innerHTML = [...groups].map(([name, projects]) => `
      <section class="project-group"><h2>${esc(name)}</h2>
        <ul class="compact">${projects.map((p) => `<li>
          <button type="button" class="compact-row" data-project="${esc(p.id)}" aria-haspopup="dialog">
            <span class="compact-head"><strong>${esc(p.nama)}</strong><span class="year">${esc(p.tahun)}</span></span>
            <span class="blurb">${esc(p.singkat)}</span>
            <span class="compact-tech">${(p.teknologi || []).map(esc).join(" · ")}</span>
            <span class="detail-label">${p.gambar?.length ? `Lihat galeri (${p.gambar.length} gambar)` : "Lihat detail"}</span>
          </button></li>`).join("")}</ul>
      </section>`).join("");

    const dialog = $("#detail-proyek");
    $("#kelompok").addEventListener("click", (e) => {
      const button = e.target.closest("[data-project]");
      if (!button) return;
      const p = D.proyek.find((project) => project.id === button.dataset.project);
      $("#detail-judul").textContent = p.nama;
      $("#detail-isi").innerHTML = `${gallery(p)}<p>${esc(p.deskripsi || p.singkat)}</p>${facts(p)}${links(workLinks(p))}`;
      dialog.showModal();
      const car = $(".carousel", dialog);
      if (car) enableGallery(car);
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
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
        </div>
      </article>`).join("");
  }

  if (page === "tentang") {
    const c = $("#kontak-list");
    const items = [];
    if (S.email) items.push(`<li><a class="list-row static" href="mailto:${esc(S.email)}"><span><span class="t">Email</span><br><span class="b">${esc(S.email)}</span></span></a></li>`);
    if (S.telepon) items.push(`<li><a class="list-row static" href="tel:${esc(S.telepon)}"><span><span class="t">Telepon</span><br><span class="b">${esc(S.telepon)}</span></span></a></li>`);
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
    const targets = $$(".index-head, .work-link, .card, .empty-note, .cols > div, .list > li, .compact > li");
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
