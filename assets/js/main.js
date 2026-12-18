(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
      document.body.classList.toggle("nav-open", isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest("a")) {
        closeNav();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) closeNav();
    });
  }

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.querySelector(".lightbox-close");
  var lastTrigger = null;

  if (lightbox && lightboxImg && lightboxCaption && typeof lightbox.showModal === "function") {
    document.querySelectorAll(".gallery-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var img = trigger.querySelector("img");
        var card = trigger.closest(".gallery-card");
        var captionEl = card ? card.querySelector(".gallery-caption") : null;
        if (!img) return;

        lastTrigger = trigger;
        lightboxImg.src = trigger.getAttribute("data-full") || img.currentSrc || img.src;
        lightboxImg.alt = img.alt || "";
        lightboxCaption.textContent = captionEl
          ? captionEl.textContent.replace(/\s+/g, " ").trim()
          : img.alt || "";
        lightbox.showModal();
        document.body.classList.add("lightbox-open");
      });
    });

    function closeLightbox() {
      if (lightbox.open) lightbox.close();
    }

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      lightboxImg.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }
})();
