/* ============================================================
   BUNNU · interações
   ============================================================ */
(function () {
  // Nav: fundo ao rolar
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  burger.addEventListener("click", () => links.classList.toggle("is-open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("is-open"))
  );

  // Reveal ao rolar
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Fallback imediato: o que já está na tela aparece sem esperar o observer
  const revealInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        el.classList.add("is-visible");
        observer.unobserve(el);
      }
    });
  };
  revealInView();
  document.addEventListener("visibilitychange", revealInView);

  // Integrações pendentes (WhatsApp etc.) — por enquanto rolam até #contacto
  document.querySelectorAll("[data-integration]").forEach((el) => {
    if (el.getAttribute("href") === "#") {
      el.addEventListener("click", (e) => e.preventDefault());
    }
  });
})();
