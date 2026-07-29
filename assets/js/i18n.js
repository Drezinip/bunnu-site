/* ============================================================
   BUNNU · i18n engine
   Cada idioma vive em assets/js/lang/<code>.js e se registra
   em window.BUNNU_LANGS. Adicionar um idioma = criar um arquivo.
   ============================================================ */
(function () {
  const LANGS = window.BUNNU_LANGS || {};
  const DEFAULT = "es";
  const RTL = ["ar"];

  function detectLang() {
    const saved = localStorage.getItem("bunnu-lang");
    if (saved && LANGS[saved]) return saved;
    const nav = (navigator.language || DEFAULT).toLowerCase();
    const short = nav.split("-")[0];
    if (LANGS[short]) return short;
    return DEFAULT;
  }

  function apply(code) {
    const dict = LANGS[code];
    if (!dict) return;

    document.documentElement.lang = code;
    document.documentElement.dir = RTL.includes(code) ? "rtl" : "ltr";
    document.title = dict._meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict._meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = key.split(".").reduce((o, k) => (o ? o[k] : null), dict);
      if (value) el.textContent = value;
    });

    const current = document.getElementById("langCurrent");
    if (current) current.textContent = code.toUpperCase();

    document.querySelectorAll("#langMenu li").forEach((li) => {
      li.classList.toggle("is-active", li.dataset.code === code);
    });

    localStorage.setItem("bunnu-lang", code);
  }

  function buildMenu() {
    const menu = document.getElementById("langMenu");
    if (!menu) return;
    Object.keys(LANGS).forEach((code) => {
      const li = document.createElement("li");
      li.dataset.code = code;
      li.setAttribute("role", "option");
      li.innerHTML =
        "<span>" + LANGS[code]._meta.name + "</span>" +
        '<span class="code">' + code.toUpperCase() + "</span>";
      li.addEventListener("click", () => {
        apply(code);
        toggleMenu(false);
      });
      menu.appendChild(li);
    });
  }

  function toggleMenu(force) {
    const menu = document.getElementById("langMenu");
    const btn = document.getElementById("langBtn");
    const open = force !== undefined ? force : !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildMenu();
    apply(detectLang());

    document.getElementById("langBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });
    document.addEventListener("click", () => toggleMenu(false));
  });

  window.BUNNU_I18N = { apply: apply };
})();
