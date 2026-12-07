/* idcard.js: makes a member card picture on the member's own phone.
   Nothing is sent anywhere. The card says it is NOT verified by the club. */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("card-form");
  if (!form) return;
  const result = document.getElementById("card-result"), canvas = document.getElementById("card-canvas"), dl = document.getElementById("card-dl");
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your name.",
    phone: v => /^\+?[0-9\s-]{10,15}$/.test(v.trim()) || "Please enter a valid number.",
    address: v => v.trim().length >= 5 || "Please enter your address."
  };
  const fields = [...form.querySelectorAll("input[name],textarea")];
  const check = el => {
    const r = rules[el.name](el.value), f = el.closest(".field");
    f.classList.toggle("invalid", r !== true);
    f.querySelector(".error").textContent = r === true ? "" : r;
    return r === true;
  };
  fields.forEach(el => el.addEventListener("blur", () => check(el)));

  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

  async function draw(d) {
    try {
      await Promise.all([document.fonts.load('600 38px "Cormorant Garamond"'), document.fonts.load('600 26px "Noto Sans Bengali"'), document.fonts.load('600 20px "Open Sans"')]);
    } catch (e) {}
    let logo = null;
    try { logo = await loadImg("logo.png"); } catch (e) {}
    const W = 1011, H = 638, ctx = canvas.getContext("2d");
    const TEAL = "#1f525c", GOLD = "#d4b25c", INK = "#1d3a40", MUTED = "#5f7276", RED = "#a32020";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = TEAL; ctx.fillRect(0, 0, W, 140);
    ctx.fillStyle = GOLD; ctx.fillRect(0, 140, W, 6);
    let tx = 36;
    if (logo) { const lh = 112, lw = lh * logo.width / logo.height; ctx.drawImage(logo, 30, 14, lw, lh); tx = 30 + lw + 26; }
    ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff"; ctx.font = '600 38px "Cormorant Garamond", Georgia, serif'; ctx.fillText("THUBA STATION PARA SAMITY", tx, 62);
    ctx.fillStyle = GOLD; ctx.font = '600 26px "Noto Sans Bengali", "Open Sans", sans-serif'; ctx.fillText("থুবা স্টেশন পাড়া সমিতি", tx, 98);
    ctx.fillStyle = "#e8f0f1"; ctx.font = '600 18px "Open Sans", "Noto Sans Bengali", sans-serif'; ctx.fillText("MEMBER CARD  ·  সদস্য কার্ড", tx, 126);

    const label = (en, bn, y) => { ctx.fillStyle = MUTED; ctx.font = '600 17px "Open Sans", "Noto Sans Bengali", sans-serif'; ctx.fillText(en + " / " + bn, 50, y); };
    const wrap = (text, maxW, maxLines) => {
      const words = text.split(/\s+/), lines = []; let cur = "";
      words.forEach(w => { const t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
      if (cur) lines.push(cur);
      if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].replace(/.{0,2}$/, "…"); }
      return lines;
    };
    label("NAME", "নাম", 182);
    let size = 36; ctx.font = '700 ' + size + 'px "Open Sans", "Noto Sans Bengali", sans-serif';
    while (size > 20 && ctx.measureText(d.name).width > 910) { size -= 2; ctx.font = '700 ' + size + 'px "Open Sans", "Noto Sans Bengali", sans-serif'; }
    ctx.fillStyle = INK; ctx.fillText(d.name, 50, 220);
    label("PHONE", "ফোন", 258);
    ctx.fillStyle = INK; ctx.font = '600 30px "Open Sans", "Noto Sans Bengali", sans-serif'; ctx.fillText(d.phone, 50, 294);
    label("ADDRESS", "ঠিকানা", 332);
    ctx.fillStyle = INK; ctx.font = '600 27px "Open Sans", "Noto Sans Bengali", sans-serif';
    wrap(d.address, 910, 3).forEach((ln, i) => ctx.fillText(ln, 50, 366 + i * 34));
    const issued = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillStyle = MUTED; ctx.font = '400 16px "Open Sans", sans-serif'; ctx.textAlign = "right"; ctx.fillText("Issued: " + issued, W - 50, 478); ctx.textAlign = "left";

    ctx.fillStyle = "#f4f1ea"; ctx.fillRect(0, 496, W, H - 496);
    ctx.fillStyle = MUTED; ctx.font = '400 16px "Open Sans", sans-serif';
    ctx.fillText("© " + new Date().getFullYear() + " Thuba Station Para Samity. All rights reserved.", 50, 526);
    ctx.fillStyle = RED; ctx.font = '700 20px "Open Sans", sans-serif';
    ctx.fillText("This card is not verified by the club.", 50, 558);
    ctx.fillText("Please contact the club to verify.", 50, 584);
    ctx.font = '600 16px "Noto Sans Bengali", "Open Sans", sans-serif';
    ctx.fillText("এই কার্ড ক্লাব দ্বারা যাচাই করা নয়। যাচাই করতে ক্লাবের সাথে যোগাযোগ করুন।", 50, 614);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.strokeRect(3, 3, W - 6, H - 6);
    result.hidden = false;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!fields.map(check).every(Boolean)) return;
    const d = Object.fromEntries(new FormData(form));
    draw({ name: d.name.trim(), phone: d.phone.trim(), address: d.address.trim().replace(/\s+/g, " ") })
      .then(() => result.scrollIntoView({ behavior: "smooth", block: "start" }));
  });
  dl.addEventListener("click", () => {
    canvas.toBlob(b => {
      const a = document.createElement("a");
      const nm = (form.elements.name.value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      a.href = URL.createObjectURL(b); a.download = "member-card" + (nm ? "-" + nm : "") + ".png";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/png");
  });

  // details typed in the Join form come across automatically (kept only in this browser tab)
  try {
    const saved = JSON.parse(sessionStorage.getItem("memberDraft") || "null");
    if (saved && saved.name) {
      form.elements.name.value = saved.name; form.elements.phone.value = saved.phone || ""; form.elements.address.value = saved.address || "";
      if (fields.map(check).every(Boolean)) draw({ name: saved.name, phone: saved.phone, address: saved.address });
    }
  } catch (e) {}
});
