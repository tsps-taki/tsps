/* pwa.js — "Install app" button + service worker */
(function () {
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  if (standalone) return;                                   // already installed: no button
  const bn = () => typeof getLang === "function" && getLang() === "bn";
  const txt = (k, en) => (bn() && typeof BN !== "undefined" && BN[k]) || en;
  const closed = () => { try { return sessionStorage.getItem("installClosed"); } catch (e) { return null; } };
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  let deferred = null, pill = null;

  function show() {
    if (pill || closed()) return;
    const wait = document.getElementById("splash") ? 4600 : 800;        // after the logo screen
    setTimeout(() => {
      if (pill || closed()) return;
      pill = document.createElement("div");
      pill.id = "install-pill";
      pill.innerHTML = '<button type="button" class="ip-main"></button><button type="button" class="ip-x" aria-label="Close">×</button>';
      pill.querySelector(".ip-main").textContent = "📲 " + txt("install.btn", "Install app");
      document.body.appendChild(pill);
      pill.querySelector(".ip-main").addEventListener("click", async () => {
        if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; hide(); }
        else tip();                                                       // iPhone: show how-to
      });
      pill.querySelector(".ip-x").addEventListener("click", () => { try { sessionStorage.setItem("installClosed", "1"); } catch (e) {} hide(); });
    }, wait);
  }
  function hide() { if (pill) { pill.remove(); pill = null; } const t = document.getElementById("install-tip"); if (t) t.remove(); }
  function tip() {
    if (document.getElementById("install-tip")) return;
    const t = document.createElement("div");
    t.id = "install-tip";
    t.textContent = txt("install.ios", "On iPhone: tap the Share button in Safari, then choose “Add to Home Screen”.");
    t.addEventListener("click", () => t.remove());
    document.body.appendChild(t);
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; show(); });
  window.addEventListener("appinstalled", hide);
  if (ios) show();
})();
