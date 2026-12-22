/* =============================================================
   app.js — Gestione menu laterale, pagina attiva e link vuoti
   Funziona anche in locale (file://) senza server né librerie esterne.
   ============================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.querySelector(".overlay");
  const toggleBtn = document.querySelector(".menu-toggle");
  const closeBtn = document.querySelector(".sidebar__close");
  const openMenuBtns = document.querySelectorAll("[data-open-menu]");
  const sidebarLinks = document.querySelectorAll(".sidebar__link");
  const currentLabel = document.querySelector("[data-current-section]");
  const emptyLinks = document.querySelectorAll(".link-slot--vuoto");

  let lastTrigger = null;

  /* --- Apertura e chiusura del menu laterale --- */
  function openMenu(trigger) {
    if (!sidebar) return;
    lastTrigger = trigger || toggleBtn;
    sidebar.classList.add("is-open");
    overlay?.classList.add("is-visible");
    document.body.classList.add("is-locked");
    toggleBtn?.setAttribute("aria-expanded", "true");
    closeBtn?.focus();
  }

  function closeMenu() {
    if (!sidebar || !sidebar.classList.contains("is-open")) return;
    sidebar.classList.remove("is-open");
    overlay?.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
    toggleBtn?.setAttribute("aria-expanded", "false");
    lastTrigger?.focus();
  }

  toggleBtn?.addEventListener("click", () => {
    if (sidebar?.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu(toggleBtn);
    }
  });

  openMenuBtns.forEach((btn) => {
    btn.addEventListener("click", () => openMenu(btn));
  });

  closeBtn?.addEventListener("click", closeMenu);
  overlay?.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  /* --- Evidenzia automaticamente la pagina corrente nel menu --- */
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  sidebarLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const isCurrent = href === currentFile;

    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
      if (currentLabel && link.dataset.label) {
        currentLabel.textContent = link.dataset.label;
      }
    } else {
      link.removeAttribute("aria-current");
    }

    link.addEventListener("click", closeMenu);
  });

  /* --- Impedisce il salto a "#" sui link ancora da inserire --- */
  emptyLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});