/* ----------------------------------------------------------------------------
   Elevate NextGen — shared site behaviour for the static HTML build.
   Recreates the interactive pieces from the original React app:
   navbar, footer, soundwave bars, scroll reveals, count-up stats, the intro
   splash, video gallery, locked curriculum gates and contact/board forms.
---------------------------------------------------------------------------- */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --- soundwave motif ----------------------------------------------------- */
  var WAVE_HEIGHTS = [38, 72, 52, 100, 64, 90, 56, 80, 44, 68, 48, 96, 60];
  var WAVE_DELAYS = [0, 0.18, 0.36, 0.12, 0.5, 0.24, 0.42, 0.06, 0.3, 0.46, 0.15, 0.33, 0.27];

  function waveMarkup(bars) {
    var html = "";
    for (var i = 0; i < bars; i++) {
      var h = WAVE_HEIGHTS[i % WAVE_HEIGHTS.length];
      var d = WAVE_DELAYS[i % WAVE_DELAYS.length];
      html +=
        '<span class="wave-bar" style="height:' +
        h +
        "%;animation-delay:" +
        d +
        's"></span>';
    }
    return html;
  }

  function buildWaves(root) {
    (root || document).querySelectorAll(".wave[data-bars]").forEach(function (el) {
      if (el.dataset.built === "1") return;
      el.innerHTML = waveMarkup(parseInt(el.dataset.bars, 10) || 9);
      el.setAttribute("aria-hidden", "true");
      el.dataset.built = "1";
    });
  }

  /* --- navbar -------------------------------------------------------------- */
  var NAV = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "programs.html", label: "Programs" },
    { href: "get-involved.html", label: "Get Involved" },
    { href: "impact.html", label: "Impact" },
    { href: "contact.html", label: "Contact" },
  ];

  function currentPage() {
    var path = window.location.pathname.split("/").pop();
    if (!path || path === "") return "index.html";
    return path;
  }

  function logoMarkup() {
    return (
      '<a href="index.html" class="group flex items-center gap-2.5" aria-label="Elevate NextGen home">' +
      '<span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-periwinkle-400 to-periwinkle-600 text-white shadow-soft transition-transform group-hover:-translate-y-0.5">' +
      '<span class="wave h-5 text-white" data-bars="5"></span>' +
      "</span>" +
      '<span class="flex flex-col leading-none">' +
      '<span class="font-display text-base font-bold tracking-tight text-ink-900">Elevate <span class="text-periwinkle-500">NextGen</span></span>' +
      '<span class="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-700/45">Student-led nonprofit</span>' +
      "</span></a>"
    );
  }

  function buildNavbar() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var page = currentPage();

    var desktopLinks = NAV.map(function (item) {
      var active = item.href === page;
      var cls = active
        ? "text-periwinkle-700"
        : "text-ink-700/65 hover:text-ink-900";
      var underline = active
        ? '<span class="absolute inset-x-3 -bottom-0.5 h-px bg-periwinkle-500"></span>'
        : "";
      return (
        '<a href="' +
        item.href +
        '" class="relative px-3 py-2 text-[0.8125rem] font-semibold tracking-wide transition-colors ' +
        cls +
        '"><span class="relative">' +
        item.label +
        underline +
        "</span></a>"
      );
    }).join("");

    var mobileLinks = NAV.map(function (item) {
      var active = item.href === page;
      var cls = active
        ? "bg-periwinkle-50 text-periwinkle-700"
        : "text-ink-700 hover:bg-cream-200/80";
      return (
        '<a href="' +
        item.href +
        '" class="rounded-lg px-4 py-3 text-[0.95rem] font-semibold transition-colors ' +
        cls +
        '">' +
        item.label +
        "</a>"
      );
    }).join("");

    host.innerHTML =
      '<header id="eng-header" class="sticky top-0 z-50 border-b border-transparent bg-cream-50/40 transition-all duration-300">' +
      '<nav class="container-page flex h-16 items-center justify-between">' +
      logoMarkup() +
      '<div class="hidden items-center gap-0.5 lg:flex">' +
      desktopLinks +
      "</div>" +
      '<div class="hidden lg:block"><a href="get-involved.html" class="btn-primary px-5 py-2.5 text-[0.8125rem]">Join Us</a></div>' +
      '<button type="button" id="eng-menu-btn" class="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-300 bg-white text-ink-800 lg:hidden" aria-label="Toggle menu" aria-expanded="false">' +
      '<div class="flex flex-col gap-1.5">' +
      '<span class="eng-burger h-0.5 w-4 rounded bg-current transition-transform"></span>' +
      '<span class="eng-burger h-0.5 w-4 rounded bg-current transition-opacity"></span>' +
      '<span class="eng-burger h-0.5 w-4 rounded bg-current transition-transform"></span>' +
      "</div></button>" +
      "</nav>" +
      '<div id="eng-mobile" class="overflow-hidden border-t border-cream-300/70 bg-cream-50/98 backdrop-blur-md transition-[max-height] duration-300 lg:hidden" style="max-height:0">' +
      '<div class="container-page flex flex-col gap-1 py-4">' +
      mobileLinks +
      '<a href="get-involved.html" class="btn-primary mt-3 w-full">Join Us</a>' +
      "</div></div>" +
      "</header>";

    var header = document.getElementById("eng-header");
    var onScroll = function () {
      if (window.scrollY > 8) {
        header.classList.add("border-cream-300/80", "bg-cream-50/95", "backdrop-blur-md");
        header.classList.remove("border-transparent", "bg-cream-50/40");
      } else {
        header.classList.remove("border-cream-300/80", "bg-cream-50/95", "backdrop-blur-md");
        header.classList.add("border-transparent", "bg-cream-50/40");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var menuBtn = document.getElementById("eng-menu-btn");
    var mobile = document.getElementById("eng-mobile");
    var open = false;
    menuBtn.addEventListener("click", function () {
      open = !open;
      mobile.style.maxHeight = open ? "24rem" : "0";
      menuBtn.setAttribute("aria-expanded", String(open));
      var bars = menuBtn.querySelectorAll(".eng-burger");
      if (open) {
        bars[0].classList.add("translate-y-2", "rotate-45");
        bars[1].classList.add("opacity-0");
        bars[2].classList.add("-translate-y-2", "-rotate-45");
      } else {
        bars[0].classList.remove("translate-y-2", "rotate-45");
        bars[1].classList.remove("opacity-0");
        bars[2].classList.remove("-translate-y-2", "-rotate-45");
      }
    });
  }

  /* --- footer -------------------------------------------------------------- */
  var SOCIALS = [
    { label: "Instagram", handle: "@elevatenextgen", href: "https://instagram.com" },
    { label: "YouTube", handle: "Elevate NextGen", href: "https://youtube.com" },
    { label: "LinkedIn", handle: "Elevate NextGen", href: "https://linkedin.com" },
    { label: "TikTok", handle: "@elevatenextgen", href: "https://tiktok.com" },
  ];
  var ORG = {
    name: "Elevate NextGen",
    founderName: "Saanya",
    email: "contact.elevatenextgen@gmail.com",
    location: "United States  \u00b7  India",
  };

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var socialLinks = SOCIALS.map(function (s) {
      return (
        '<li><a href="' +
        s.href +
        '" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 hover:text-white">' +
        '<span class="font-semibold text-white">' +
        s.label +
        '</span><span class="text-periwinkle-100/70">' +
        s.handle +
        "</span></a></li>"
      );
    }).join("");

    host.innerHTML =
      '<footer class="relative mt-28">' +
      '<div class="text-periwinkle-700">' +
      waveDividerMarkup("h-14") +
      "</div>" +
      '<div class="bg-periwinkle-700 text-periwinkle-50">' +
      '<div class="container-page grid gap-14 py-16 md:grid-cols-[1.35fr_1fr_1fr]">' +
      "<div>" +
      '<div class="inline-block rounded-xl bg-white px-3.5 py-2.5">' +
      logoMarkup() +
      "</div>" +
      '<p class="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-periwinkle-100/85">A student-led nonprofit founded by ' +
      ORG.founderName +
      ", training young people in public speaking, career readiness, and political voice.</p>" +
      '<p class="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-periwinkle-100/55">' +
      ORG.location +
      "</p></div>" +
      '<div><h3 class="font-display text-lg font-semibold text-white">Explore</h3>' +
      '<ul class="mt-5 space-y-3 text-sm text-periwinkle-100/80">' +
      '<li><a href="about.html" class="transition-colors hover:text-white">About us</a></li>' +
      '<li><a href="programs.html" class="transition-colors hover:text-white">Programs</a></li>' +
      '<li><a href="get-involved.html" class="transition-colors hover:text-white">Get involved</a></li>' +
      '<li><a href="impact.html" class="transition-colors hover:text-white">Our impact</a></li>' +
      '<li><a href="contact.html" class="transition-colors hover:text-white">Contact</a></li>' +
      "</ul></div>" +
      '<div><h3 class="font-display text-lg font-semibold text-white">Connect</h3>' +
      '<ul class="mt-5 space-y-3 text-sm text-periwinkle-100/80">' +
      socialLinks +
      '<li><a href="mailto:' +
      ORG.email +
      '" class="transition-colors hover:text-white">' +
      ORG.email +
      "</a></li></ul></div>" +
      "</div>" +
      '<div class="border-t border-white/10"><div class="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs tracking-wide text-periwinkle-100/55 sm:flex-row">' +
      "<p>\u00a9 " +
      new Date().getFullYear() +
      " " +
      ORG.name +
      ". All voices welcome.</p>" +
      "<p>Made by students, for students.</p>" +
      "</div></div></div></footer>";
  }

  /* --- wave divider helper (string) --------------------------------------- */
  function waveDividerMarkup(heightClass, flip) {
    return (
      '<svg class="block w-full ' +
      (heightClass || "h-14") +
      '" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"' +
      (flip ? ' style="transform:scaleY(-1)"' : "") +
      '><path fill="currentColor" d="M0,64 C120,96 240,32 360,40 C480,48 600,112 720,112 C840,112 960,40 1080,32 C1200,24 1320,80 1440,72 L1440,120 L0,120 Z"/></svg>'
    );
  }

  /* --- scroll reveal ------------------------------------------------------- */
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = parseFloat(el.dataset.delay || "0");
            el.style.transitionDelay = delay + "s";
            el.classList.add("is-visible");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px" }
    );
    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  /* --- count-up stats ------------------------------------------------------ */
  function setupCounters() {
    var els = document.querySelectorAll("[data-counter]");
    var animate = function (el) {
      var value = parseFloat(el.dataset.counter) || 0;
      var suffix = el.dataset.suffix || "";
      var duration = 1800;
      if (prefersReduced) {
        el.textContent = value.toLocaleString() + suffix;
        return;
      }
      var start = performance.now();
      var tick = function (now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        el.textContent = Math.round(eased * value).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach(animate);
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  /* --- intro splash (home only) ------------------------------------------- */
  var SESSION_KEY = "eng-intro-seen";

  function storageGet(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (err) {
      /* file:// and blocked storage must not abort page init */
    }
  }

  function setupIntro() {
    var overlay = document.getElementById("eng-intro");
    if (!overlay) return;
    if (prefersReduced || storageGet(SESSION_KEY)) {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      return;
    }
    storageSet(SESSION_KEY, "1");
    document.body.style.overflow = "hidden";

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      document.body.style.overflow = "";
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }

    window.setTimeout(function () {
      overlay.classList.add("intro-hide");
    }, 2200);
    overlay.addEventListener("transitionend", function (e) {
      if (e.target === overlay) dismiss();
    });
    window.setTimeout(dismiss, 3400);
  }

  /* --- video gallery ------------------------------------------------------- */
  function setupVideos() {
    document.querySelectorAll("[data-video]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.video;
        var title = btn.dataset.title || "";
        var wrap = btn.parentNode;
        var iframe = document.createElement("iframe");
        iframe.className = "absolute inset-0 h-full w-full";
        iframe.src =
          "https://www.youtube-nocookie.com/embed/" +
          id +
          "?autoplay=1&rel=0";
        iframe.title = title;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        wrap.replaceChild(iframe, btn);
      });
    });
  }

  /* --- form email delivery (FormSubmit → ORG.email) ------------------------ */
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + ORG.email;

  function collectFormFields(form) {
    var data = {};
    var fd = new FormData(form);
    fd.forEach(function (value, key) {
      data[key] = value;
    });
    return data;
  }

  function setSubmitBusy(form, busy) {
    var btn = form.querySelector('[type="submit"]');
    if (!btn) return;
    if (busy) {
      btn.dataset.prevLabel = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = "Sending…";
    } else {
      btn.disabled = false;
      if (btn.dataset.prevLabel) btn.innerHTML = btn.dataset.prevLabel;
    }
  }

  function showFormError(form, message) {
    var existing = form.querySelector("[data-form-error]");
    if (!existing) {
      existing = document.createElement("p");
      existing.setAttribute("data-form-error", "1");
      existing.className = "text-center text-sm font-semibold text-coral-600";
      form.appendChild(existing);
    }
    existing.textContent =
      message ||
      "Something went wrong. Please try again or email " + ORG.email + ".";
  }

  function clearFormError(form) {
    var existing = form.querySelector("[data-form-error]");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
  }

  function isFilePage() {
    return window.location.protocol === "file:";
  }

  function sendFormEmail(payload) {
    if (isFilePage()) {
      return Promise.reject(
        new Error(
          "Open the site with serve.ps1 (or the live website), not by double-clicking the HTML file — then submit again."
        )
      );
    }
    payload._url = window.location.href;
    return fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    }).then(function (res) {
      return res.json().then(function (body) {
        var msg = (body && body.message) || "";
        var ok =
          res.ok &&
          String(body && body.success).toLowerCase() !== "false";
        // First-time FormSubmit activation still delivered the email
        if (
          /activat/i.test(msg) ||
          /confirm/i.test(msg) ||
          /check your email/i.test(msg)
        ) {
          return {
            activated: false,
            message:
              "Check " +
              ORG.email +
              " (and Spam) for an email from FormSubmit. Click Activate Form, then submit again.",
          };
        }
        if (!ok) {
          throw new Error(msg || "Send failed");
        }
        return { activated: true, message: msg };
      });
    });
  }

  function alertIfNeedsActivation(result) {
    if (result && result.activated === false && result.message) {
      window.alert(result.message);
    }
  }

  /* --- locked curriculum --------------------------------------------------- */
  function setupLockedCurriculum() {
    document.querySelectorAll("[data-locked]").forEach(function (root) {
      var form = root.querySelector("form");
      var list = root.querySelector("[data-curriculum-list]");
      var lock = root.querySelector("[data-lock-overlay]");
      var gate = root.querySelector("[data-gate]");
      var success = root.querySelector("[data-unlocked]");
      if (!form) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearFormError(form);
        var name = (form.querySelector('[name="name"]') || {}).value || "";
        var email = (form.querySelector('[name="email"]') || {}).value || "";
        var program = root.getAttribute("data-program") || "Curriculum unlock";
        var payload = collectFormFields(form);
        payload.form_type = "Curriculum unlock";
        payload.program = program;
        payload._subject =
          "Elevate NextGen — Curriculum unlock (" + program + ")";
        payload._template = "table";
        payload._captcha = false;
        if (payload.email) payload._replyto = payload.email;
        setSubmitBusy(form, true);
        sendFormEmail(payload)
          .then(function (result) {
            alertIfNeedsActivation(result);
            list.classList.remove("blur-sm", "pointer-events-none", "select-none");
            if (lock) lock.style.display = "none";
            if (gate) gate.style.display = "none";
            if (success) {
              success.style.display = "block";
              var nameEl = success.querySelector("[data-first-name]");
              if (nameEl) nameEl.textContent = name.split(" ")[0] || "friend";
              var emailEl = success.querySelector("[data-email]");
              if (emailEl) emailEl.textContent = email;
            }
          })
          .catch(function (err) {
            showFormError(form, err && err.message);
          })
          .then(function () {
            setSubmitBusy(form, false);
          });
      });
    });
  }

  /* --- contact / board application forms ----------------------------------- */
  function setupForms() {
    document.querySelectorAll("[data-success-form]").forEach(function (root) {
      var form = root.querySelector("form");
      var success = root.querySelector("[data-success]");
      if (!form || !success) return;
      var isBoard = !!form.querySelector('[name="why"]');
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearFormError(form);
        var payload = collectFormFields(form);
        payload.form_type = isBoard
          ? "Board application"
          : "Contact inquiry";
        payload._subject = isBoard
          ? "Elevate NextGen — Board application"
          : "Elevate NextGen — Contact inquiry";
        payload._template = "table";
        payload._captcha = false;
        if (payload.email) payload._replyto = payload.email;
        setSubmitBusy(form, true);
        sendFormEmail(payload)
          .then(function (result) {
            alertIfNeedsActivation(result);
            form.style.display = "none";
            success.style.display = "flex";
          })
          .catch(function (err) {
            showFormError(form, err && err.message);
          })
          .then(function () {
            setSubmitBusy(form, false);
          });
      });
      var reset = success.querySelector("[data-reset]");
      if (reset) {
        reset.addEventListener("click", function () {
          form.reset();
          clearFormError(form);
          form.style.display = "";
          success.style.display = "none";
        });
      }
    });
  }

  /* --- smooth anchor scroll for in-page hash links ------------------------- */
  function setupHashScroll() {
    if (window.location.hash) {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }

  /* --- init ---------------------------------------------------------------- */
  function init() {
    buildNavbar();
    buildFooter();
    buildWaves(document);
    setupReveal();
    setupCounters();
    setupVideos();
    setupLockedCurriculum();
    setupForms();
    setupHashScroll();
    setupIntro();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
