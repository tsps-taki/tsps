document.addEventListener("DOMContentLoaded", () => {
  /* Tabs */
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");
  function showTab(name) {
    tabs.forEach(t => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    panels.forEach(p => p.classList.toggle("active", p.id === name));
  }
  tabs.forEach(t => t.addEventListener("click", () => { showTab(t.dataset.tab); history.replaceState(null, "", "#" + t.dataset.tab); }));
  if (location.hash === "#videos") showTab("videos");

  /* Photos: hide broken images behind a placeholder */
  document.querySelectorAll(".photo img").forEach(img =>
    img.addEventListener("error", () => img.closest(".photo").classList.add("missing")));

  /* Lightbox */
  let items = [...document.querySelectorAll(".photo")];
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  let idx = 0, loadToken = 0;
  function open(i) {
    idx = (i + items.length) % items.length;
    const el = items[idx];
    const quick = el.dataset.medium || el.querySelector("img").src;   // small version shows instantly
    lbImg.src = quick;
    lbImg.alt = el.dataset.caption;
    const token = ++loadToken;
    if (el.dataset.full) {                                           // then swap to the full-size photo
      const big = new Image();
      big.onload = () => { if (token === loadToken && !lb.hidden) lbImg.src = el.dataset.full; };
      big.src = el.dataset.full;
    }
    lbCap.textContent = el.dataset.caption;
    lb.classList.toggle("no-img", el.classList.contains("missing"));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".photo").forEach(el => el.addEventListener("click", () => { const v = el.closest(".album-view"); items = [...v.querySelectorAll(".photo")]; open(items.indexOf(el)); }));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => open(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => open(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open(idx - 1);
    if (e.key === "ArrowRight") open(idx + 1);
  });


  /* ---------- Download a photo straight from this site ---------- */
  async function downloadPhoto(url, name, btn) {
    const old = btn ? btn.innerHTML : "";
    if (btn) btn.textContent = document.documentElement.classList.contains("is-bn") ? "ডাউনলোড হচ্ছে…" : "Downloading…";
    try {
      const r = await fetch(url, { mode: "cors" });
      if (!r.ok) throw new Error("bad response");
      const blob = await r.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name || "photo.jpg";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch (e) {
      window.open(url, "_blank", "noopener");   // backup if the browser blocks a direct download
    }
    if (btn) btn.innerHTML = old;
  }
  const photoInfo = el => ({ url: el.dataset.full || el.querySelector("img").src, name: el.dataset.name || (el.dataset.caption || "photo") + ".jpg" });
  lb.querySelector(".lb-dl").addEventListener("click", e => { const p = photoInfo(items[idx]); downloadPhoto(p.url, p.name, e.currentTarget); });
  document.querySelectorAll(".photo .dlmini").forEach(m => {
    const go = e => { e.stopPropagation(); e.preventDefault(); const p = photoInfo(m.closest(".photo")); downloadPhoto(p.url, p.name, null); };
    m.addEventListener("click", go);
    m.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") go(e); });
  });

  /* ---------- Albums: list first, then the album contents ---------- */
  const isBn = () => document.documentElement.classList.contains("is-bn");
  const label = el => isBn() ? el.dataset.bn : el.dataset.en;
  function applyAlbumLang() {
    document.querySelectorAll("[data-en][data-bn]").forEach(el => { el.textContent = label(el); });
    document.querySelectorAll(".album").forEach(al => {
      const view = document.getElementById(al.dataset.album);
      const n = view ? view.querySelectorAll(".photo, .video").length : 0;
      const kind = al.dataset.album.startsWith("videos") ? (isBn() ? "টি ভিডিও" : (n === 1 ? "video" : "videos")) : (isBn() ? "টি ছবি" : (n === 1 ? "photo" : "photos"));
      al.querySelector(".count").textContent = isBn() ? n.toLocaleString("bn-IN") + " " + kind : n + " " + kind;
    });
  }
  const rootList = panel => panel.querySelector(":scope > .albums");
  function showView(panel, id) {
    rootList(panel).hidden = id !== "root";
    panel.querySelectorAll(".album-view").forEach(v => v.hidden = v.id !== id);
    if (id !== "root") items = [...document.getElementById(id).querySelectorAll(".photo")];   // viewer browses this folder only
    window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  }
  const showAlbumList = panel => showView(panel, "root");
  document.querySelectorAll(".album").forEach(al => al.addEventListener("click", () => {
    const v = document.getElementById(al.dataset.album);
    showView(v.closest(".panel"), al.dataset.album);
  }));
  document.querySelectorAll(".back").forEach(btn => btn.addEventListener("click", () => {
    const v = btn.closest(".album-view");
    showView(v.closest(".panel"), v.dataset.parent || "root");
  }));
  // going to another tab always returns to its album list
  tabs.forEach(t => t.addEventListener("click", () => panels.forEach(showAlbumList)));
  // language button changes text: refresh album names/counts
  document.getElementById("lang-btn")?.addEventListener("click", () => setTimeout(applyAlbumLang, 0));
  applyAlbumLang();
  setTimeout(applyAlbumLang, 50);

  /* Videos: load player only when clicked */
  document.querySelectorAll(".video").forEach(card => {
    const thumb = card.querySelector(".thumb");
    const yt = card.dataset.youtube;
    if (yt && !yt.startsWith("YOUR_")) thumb.style.backgroundImage = `url(https://img.youtube.com/vi/${yt}/hqdefault.jpg)`;
    thumb.addEventListener("click", () => {
      let player;
      if (yt) {
        player = document.createElement("iframe");
        player.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
        player.allow = "autoplay; encrypted-media; picture-in-picture";
        player.allowFullscreen = true;
        player.title = card.querySelector("h3").textContent;
      } else {
        player = document.createElement("video");
        player.src = card.dataset.file;
        player.controls = true; player.autoplay = true; player.playsInline = true;
      }
      thumb.replaceWith(player);
    });
  });
});
