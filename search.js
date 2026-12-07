/* ==========================================================
   search.js: search box with suggestions
   Searches pages, events, albums, downloads and committee members,
   in English and Bengali. Works from the magnifier in the top bar.
   ========================================================== */
(function () {
  const MEMBERS = [{"en": "Prashanta Mitra", "bn": "প্রশান্ত মিত্র", "k": "com.pres", "sub": "President"}, {"en": "Pulak Basu", "bn": "পুলক বসু", "k": "com.vp", "sub": "Vice President"}, {"en": "Rajiv Sarkar", "bn": "রাজীব সরকার", "k": "com.sec", "sub": "Secretary"}, {"en": "Shubhajit Ghosh", "bn": "শুভজিৎ ঘোষ", "k": "com.asec", "sub": "Assistant Secretary"}, {"en": "Souradeep Das", "bn": "সৌরদ্বীপ দাশ", "k": "com.asec", "sub": "Assistant Secretary"}, {"en": "Subhashish Das", "bn": "শুভাশীষ দাশ", "k": "com.tre", "sub": "Treasurer"}, {"en": "Ramkrishna Poddar", "bn": "রামকৃষ্ণ পোদ্দার", "k": "com.audit", "sub": "Auditor"}, {"en": "Ujjal Paul", "bn": "উজ্জ্বল পাল", "k": "com.audit", "sub": "Auditor"}, {"en": "Kalpana Sarkar", "bn": "কল্পনা সরকার", "k": "com.cult", "sub": "Cultural Secretary"}, {"en": "Sourav Das", "bn": "সৌরভ দাস", "k": "com.sport", "sub": "Sports Secretary"}, {"en": "Sanjay Rishi Das", "bn": "সঞ্জয় ঋষি দাস", "k": "com.sport", "sub": "Sports Secretary"}, {"en": "Palash Das", "bn": "পলাশ দাশ", "k": "com.wm", "sub": "Working Members"}, {"en": "Amit Kumar Das", "bn": "অমিত কুমার দাশ", "k": "com.wm", "sub": "Working Members"}, {"en": "Sajal Das", "bn": "সজল দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Sumit Das", "bn": "সুমিত দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Shubha Chakraborty", "bn": "শুভ চক্রবর্তী", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Aditya Das", "bn": "আদিত্য দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Anik Das", "bn": "অনীক দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Debjit Das", "bn": "দেবজিৎ দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Bubai Das", "bn": "বুবাই দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Souvik De", "bn": "সৌভিক দে", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Biplab Das", "bn": "বিপ্লব দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Sukhen Sarkar", "bn": "সুখেন সরকার", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Amit Rishi Das", "bn": "অমিত ঋষি দাস", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Tapas Das", "bn": "তাপস দাশ", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Swagata Chatterjee", "bn": "স্বাগত চ্যাটার্জী", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Suman Ray Chowdhury", "bn": "সুমন রায় চৌধুরী", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Sudarshan Pal", "bn": "সুদর্শন পাল", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Sanjeev Sarkar", "bn": "সঞ্জীব সরকার", "k": "com.exec", "sub": "General Executive Members"}, {"en": "Mira Chakraborty", "bn": "মীরা চক্রবর্তী", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Mamani Chatterjee", "bn": "মামণি চ্যাটার্জী", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Archana Mondal", "bn": "অর্চনা মণ্ডল", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Kalpana Sarkar", "bn": "কল্পনা সরকার", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Jharna Ray", "bn": "ঝর্ণা রায়", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Anima Das", "bn": "অনিমা দাশ", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Rama Mitra", "bn": "রমা মিত্র", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Joyita Biswas", "bn": "জয়িতা বিশ্বাস", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Swapna Das", "bn": "স্বপ্না দাস", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Tumpa Das", "bn": "টুম্পা দাস", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Jayanti Pal", "bn": "জয়ন্তী পাল", "k": "com.fexec", "sub": "Female Executive Members"}, {"en": "Nilratan Singha", "bn": "নীলরতন সিংহ", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Milan Mitra", "bn": "মিলন মিত্র", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Sandeep Das", "bn": "সন্দীপ দাশ", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Sukumar Das", "bn": "সুকুমার দাশ", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Tapas Banerjee", "bn": "তাপস ব্যানার্জী", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Dipak Baran Pal", "bn": "দীপক বরণ পাল", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Kenaram Biswas", "bn": "কেনারাম বিশ্বাস", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Chittaranjan Biswas", "bn": "চিত্তরঞ্জন বিশ্বাস", "k": "com.adv", "sub": "Advisory Board"}, {"en": "Ananya Das", "bn": "অনন্যা দাশ", "k": "com.deco", "sub": "Worship Area Decorators"}, {"en": "Paromita Das", "bn": "পারমিতা দাশ", "k": "com.deco", "sub": "Worship Area Decorators"}, {"en": "Swastika Chatterjee", "bn": "স্বস্তিকা চ্যাটার্জী", "k": "com.deco", "sub": "Worship Area Decorators"}, {"en": "Shubhashri Chatterjee", "bn": "শুভশ্রী চ্যাটার্জী", "k": "com.deco", "sub": "Worship Area Decorators"}, {"en": "Rajanandini Mondal", "bn": "রাজনন্দিনী মণ্ডল", "k": "com.deco", "sub": "Worship Area Decorators"}];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const lang = () => (typeof getLang === "function" ? getLang() : "en");
  const bnOf = k => (typeof BN !== "undefined" && BN[k]) || "";
  const TYPE = { page: ["Page", "পাতা"], event: ["Event", "অনুষ্ঠান"], album: ["Album", "অ্যালবাম"], notice: ["Download", "ডাউনলোড"], member: ["Member", "সদস্য"] };
  const ORDER = { page: 0, event: 1, album: 2, notice: 3, member: 4 };
  const ui = (k, en) => (lang() === "bn" && bnOf(k)) || en;

  function buildIndex() {
    const I = [], seen = new Set();
    const add = o => { const key = o.type + "|" + o.en + "|" + (o.sub || ""); if (!seen.has(key)) { seen.add(key); I.push(o); } };
    [["Upcoming Events", "আসন্ন অনুষ্ঠান", "index.html#events"],
     ["Committee", "কমিটি", "committee.html"],
     ["Media (Photos and Videos)", "মিডিয়া (ছবি ও ভিডিও)", "gallery.html"],
     ["Photos", "ছবি", "gallery.html#photos"],
     ["Videos", "ভিডিও", "gallery.html#videos"],
     ["Join Our Club", "ক্লাবে যোগ দিন", "join.html"],
     ["Member ID Card", "সদস্য কার্ড", "idcard.html"],
     ["Contact Us", "যোগাযোগ", "index.html#contact"],
     ["Notice Board", "নোটিস বোর্ড", "index.html#notices"],
     ["About the club", "ক্লাব পরিচিতি", "index.html#about"],
     ["Our Activities", "আমাদের কার্যক্রম", "index.html#activities"],
     ["Find us (Map)", "আমাদের খুঁজে নিন (মানচিত্র)", "index.html#map"],
     ["Home", "প্রচ্ছদ", "index.html#home"]
    ].forEach(([en, bn, url]) => add({ en, bn, url, type: "page" }));
    if (typeof PUJAS !== "undefined") PUJAS.forEach(p => {
      add({ en: p.en, bn: p.bn, url: "index.html#events", type: "event" });
      (p.days || []).filter(d => d.en !== p.en).forEach(d => add({ en: d.en, bn: d.bn, url: "index.html#events", type: "event", sub: p.en, subBn: p.bn }));
    });
    [["Charak Puja", "চড়ক পুজো"], ["Charak Puja 2026", "চড়ক পুজো ২০২৬"], ["Durga Puja", "দুর্গা পুজো"], ["Durga Puja 2025", "দুর্গা পুজো ২০২৫"],
     ["Event Photos", "অনুষ্ঠানের ছবি"], ["Durga Puja Highlights", "দুর্গা পুজো হাইলাইটস"]
    ].forEach(([en, bn]) => add({ en, bn, url: "gallery.html", type: "album" }));
    add({ en: "Annual accounts report 2025–26", bn: "বার্ষিক হিসাব ২০২৫–২৬", url: "accounts-2025-26.pdf", type: "notice" });
    add({ en: "Committee list 2026–27", bn: "কমিটির তালিকা ২০২৬–২৭", url: "thuba_station_para_committee_2026_2027.xlsx", type: "notice" });
    MEMBERS.forEach(m => add({ en: m.en, bn: m.bn, url: "committee.html#m-" + slug(m.en), type: "member", sub: m.sub, subBn: bnOf(m.k) || m.sub }));
    return I;
  }
  let INDEX = null;

  function score(it, q) {
    let best = 9;
    [[it.en, 0], [it.bn, 0], [it.sub, 3], [it.subBn, 3]].forEach(([t, off]) => {
      if (!t) return;
      t = t.toLowerCase();
      let s = 9;
      if (t.indexOf(q) === 0) s = 0;
      else if (t.split(/[\s\-–·,.()/]+/).some(w => w.indexOf(q) === 0)) s = 1;
      else if (t.indexOf(q) > -1) s = 2;
      if (s < 9) best = Math.min(best, s + off);
    });
    return best;
  }
  function query(q) {
    if (!INDEX) INDEX = buildIndex();
    q = (q || "").trim().toLowerCase();
    if (!q) return INDEX.filter(i => i.type === "page").slice(0, 6);
    return INDEX.map(it => ({ it, s: score(it, q) })).filter(x => x.s < 9)
      .sort((a, b) => a.s - b.s || ORDER[a.it.type] - ORDER[b.it.type] || a.it.en.localeCompare(b.it.en))
      .slice(0, 8).map(x => x.it);
  }
  window.TSPSSearch = { query };

  function flash() {                                   // jump to a committee member and highlight
    const h = location.hash;
    if (h.indexOf("#m-") !== 0) return;
    const el = [...document.querySelectorAll("[data-name-en]")].find(e => slug(e.dataset.nameEn) === h.slice(3));
    if (!el) return;
    setTimeout(() => {
      const box = el.closest(".member") || el;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      box.classList.add("flash");
      setTimeout(() => box.classList.remove("flash"), 2600);
    }, 400);
  }

  function init() {
    flash();
    window.addEventListener("hashchange", flash);
    const tools = document.querySelector(".tools");
    if (!tools) return;
    const btn = document.createElement("button");
    btn.id = "search-btn"; btn.className = "tool"; btn.type = "button"; btn.textContent = "🔍";
    btn.setAttribute("aria-label", "Search");
    tools.insertBefore(btn, tools.firstChild);

    const panel = document.createElement("div");
    panel.id = "search-panel"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true");
    panel.innerHTML = '<div class="sp-box"><div class="sp-row"><input id="sp-input" type="search" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="sp-close" aria-label="Close">×</button></div><ul id="sp-list"></ul></div>';
    document.body.appendChild(panel);
    const input = panel.querySelector("#sp-input"), list = panel.querySelector("#sp-list");
    let act = -1;

    function render() {
      list.innerHTML = ""; act = -1;
      const res = query(input.value);
      if (!res.length) { const li = document.createElement("li"); li.className = "sp-empty"; li.textContent = ui("search.none", "Nothing found"); list.appendChild(li); return; }
      const bn = lang() === "bn";
      res.forEach(r => {
        const li = document.createElement("li"), a = document.createElement("a");
        a.href = r.url;
        const t = document.createElement("span"); t.className = "sp-t"; t.textContent = bn ? (r.bn || r.en) : r.en;
        const s = document.createElement("span"); s.className = "sp-s";
        s.textContent = TYPE[r.type][bn ? 1 : 0] + (r.sub ? " · " + (bn ? (r.subBn || r.sub) : r.sub) : "");
        a.append(t, s); li.appendChild(a); list.appendChild(li);
        a.addEventListener("click", () => close());
      });
    }
    function open() {
      input.placeholder = ui("search.ph", "Search… (for example: charak, committee)");
      panel.hidden = false; input.value = ""; render(); setTimeout(() => input.focus(), 30);
    }
    function close() { panel.hidden = true; }
    btn.addEventListener("click", open);
    panel.querySelector(".sp-close").addEventListener("click", close);
    panel.addEventListener("click", e => { if (e.target === panel) close(); });
    input.addEventListener("input", render);
    document.addEventListener("keydown", e => {
      if (panel.hidden) return;
      const links = [...list.querySelectorAll("a")];
      if (e.key === "Escape") close();
      else if (e.key === "ArrowDown" && links.length) { e.preventDefault(); act = (act + 1) % links.length; }
      else if (e.key === "ArrowUp" && links.length) { e.preventDefault(); act = (act - 1 + links.length) % links.length; }
      else if (e.key === "Enter" && links.length) { e.preventDefault(); (links[act] || links[0]).click(); location.href = (links[act] || links[0]).href; return; }
      else return;
      links.forEach((l, i) => l.classList.toggle("act", i === act));
    });
  }
  document.addEventListener("DOMContentLoaded", init);
})();
