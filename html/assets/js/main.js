/* 600 задач з хімії — prototype interactions */
(function () {
  "use strict";

  /* Header shadow on scroll */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    const su = document.querySelector(".scroll-up");
    if (su) su.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => document.body.classList.toggle("nav-open"));
    document.querySelectorAll(".nav.is-mobile a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("nav-open"))
    );
  }

  /* Scroll-up */
  const su = document.querySelector(".scroll-up");
  if (su) su.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* Language switch (visual placeholder until WP/Polylang) */
  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.addEventListener("click", () => {
      b.parentElement.querySelectorAll("button").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
    })
  );

  /* Fact category filtering */
  const chips = document.querySelectorAll(".chip[data-filter]");
  const facts = document.querySelectorAll(".fact[data-cat]");
  if (chips.length && facts.length) {
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const f = chip.dataset.filter;
        facts.forEach((fact) => {
          const show = f === "all" || fact.dataset.cat === f;
          fact.classList.toggle("is-hidden", !show);
        });
      })
    );
  }

  /* Modal (order book) */
  const modal = document.querySelector(".modal");
  const openers = document.querySelectorAll("[data-open-modal]");
  if (modal) {
    const open = () => { modal.classList.add("is-open"); document.body.style.overflow = "hidden"; };
    const close = () => { modal.classList.remove("is-open"); document.body.style.overflow = ""; };
    openers.forEach((o) => o.addEventListener("click", (e) => { e.preventDefault(); open(); }));
    modal.querySelectorAll("[data-close-modal]").forEach((c) => c.addEventListener("click", close));
    modal.querySelector(".modal__backdrop")?.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* Order form (front-end only demo) */
  const form = document.querySelector("[data-order-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = form.querySelector(".form-result") || (() => {
        const n = document.createElement("p");
        n.className = "form-result form-note";
        form.appendChild(n);
        return n;
      })();
      note.textContent = "Дякуємо! Це демо-форма прототипу — у WordPress-версії заявка надсилатиметься на пошту автора.";
      note.style.color = "#18a558";
      form.reset();
    });
  }

  /* Reveal on scroll */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.12 }
    );
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("in"));
  }
})();
