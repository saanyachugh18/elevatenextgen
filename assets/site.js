/* ----------------------------------------------------------------------------
   Amplify Youth — shared site behaviour for the static HTML build.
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
      '<a href="index.html" class="group flex items-center gap-2.5" aria-label="Amplify Youth home">' +
      '<span class="flex h-10 w-10 items-center justify-center rounded-xl bg-periwinkle-500 text-white shadow-soft transition-transform group-hover:-translate-y-0.5">' +
      '<span class="wave h-5 text-white" data-bars="5"></span>' +
      "</span>" +
      '<span class="flex flex-col leading-none">' +
      '<span class="font-display text-lg font-bold text-ink-900">Amplify <span class="text-periwinkle-500">Youth</span></span>' +
      '<span class="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink-700/50">Student-led nonprofit</span>' +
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
        : "text-ink-700/70 hover:text-periwinkle-600";
      var dot = active
        ? '<span class="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coral-500"></span>'
        : "";
      return (
        '<a href="' +
        item.href +
        '" class="relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ' +
        cls +
        '"><span class="relative">' +
        item.label +
        dot +
        "</span></a>"
      );
    }).join("");

    var mobileLinks = NAV.map(function (item) {
      var active = item.href === page;
      var cls = active
        ? "bg-periwinkle-100 text-periwinkle-700"
        : "text-ink-700 hover:bg-cream-200";
      return (
        '<a href="' +
        item.href +
        '" class="rounded-xl px-4 py-3 text-base font-semibold transition-colors ' +
        cls +
        '">' +
        item.label +
        "</a>"
      );
    }).join("");

    host.innerHTML =
      '<header id="ay-header" class="sticky top-0 z-50 border-b border-transparent bg-transparent transition-all duration-300">' +
      '<nav class="container-page flex h-18 items-center justify-between py-3">' +
      logoMarkup() +
      '<div class="hidden items-center gap-1 lg:flex">' +
      desktopLinks +
      "</div>" +
      '<div class="hidden lg:block"><a href="get-involved.html" class="btn-accent px-6 py-3 text-sm">Join Us</a></div>' +
      '<button type="button" id="ay-menu-btn" class="flex h-11 w-11 items-center justify-center rounded-xl border border-cream-300 bg-white/70 text-ink-800 lg:hidden" aria-label="Toggle menu" aria-expanded="false">' +
      '<div class="flex flex-col gap-1.5">' +
      '<span class="ay-burger h-0.5 w-5 rounded bg-current transition-transform"></span>' +
      '<span class="ay-burger h-0.5 w-5 rounded bg-current transition-opacity"></span>' +
      '<span class="ay-burger h-0.5 w-5 rounded bg-current transition-transform"></span>' +
      "</div></button>" +
      "</nav>" +
      '<div id="ay-mobile" class="overflow-hidden border-t border-cream-300/70 bg-cream-50/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden" style="max-height:0">' +
      '<div class="container-page flex flex-col gap-1 py-4">' +
      mobileLinks +
      '<a href="get-involved.html" class="btn-accent mt-2 w-full">Join Us</a>' +
      "</div></div>" +
      "</header>";

    var header = document.getElementById("ay-header");
    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add("border-cream-300/70", "bg-cream-50/85", "backdrop-blur-md");
        header.classList.remove("border-transparent", "bg-transparent");
      } else {
        header.classList.remove("border-cream-300/70", "bg-cream-50/85", "backdrop-blur-md");
        header.classList.add("border-transparent", "bg-transparent");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var menuBtn = document.getElementById("ay-menu-btn");
    var mobile = document.getElementById("ay-mobile");
    var open = false;
    menuBtn.addEventListener("click", function () {
      open = !open;
      mobile.style.maxHeight = open ? "24rem" : "0";
      menuBtn.setAttribute("aria-expanded", String(open));
      var bars = menuBtn.querySelectorAll(".ay-burger");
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
    { label: "Instagram", handle: "@amplifyyouth", href: "https://instagram.com" },
    { label: "YouTube", handle: "Amplify Youth", href: "https://youtube.com" },
    { label: "LinkedIn", handle: "Amplify Youth", href: "https://linkedin.com" },
    { label: "TikTok", handle: "@amplifyyouth", href: "https://tiktok.com" },
  ];
  var ORG = {
    name: "Amplify Youth",
    founderName: "Saanya",
    email: "hello@amplifyyouth.org",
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
      '<footer class="relative mt-24">' +
      '<div class="text-periwinkle-700">' +
      waveDividerMarkup("h-16") +
      "</div>" +
      '<div class="bg-periwinkle-700 text-periwinkle-50">' +
      '<div class="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">' +
      "<div>" +
      '<div class="rounded-2xl bg-white/95 px-4 py-3 inline-block">' +
      logoMarkup() +
      "</div>" +
      '<p class="mt-5 max-w-sm text-periwinkle-100/90">A student-led nonprofit founded by ' +
      ORG.founderName +
      ', helping young people find their voice through public speaking, mentorship, and empowerment.</p>' +
      '<p class="mt-4 text-sm text-periwinkle-100/70">' +
      ORG.location +
      "</p></div>" +
      '<div><h3 class="font-display text-lg font-semibold text-white">Explore</h3>' +
      '<ul class="mt-4 space-y-2.5 text-sm text-periwinkle-100/85">' +
      '<li><a href="about.html" class="hover:text-white">About us</a></li>' +
      '<li><a href="programs.html" class="hover:text-white">Programs</a></li>' +
      '<li><a href="get-involved.html" class="hover:text-white">Get involved</a></li>' +
      '<li><a href="impact.html" class="hover:text-white">Our impact</a></li>' +
      '<li><a href="contact.html" class="hover:text-white">Contact</a></li>' +
      "</ul></div>" +
      '<div><h3 class="font-display text-lg font-semibold text-white">Connect</h3>' +
      '<ul class="mt-4 space-y-2.5 text-sm text-periwinkle-100/85">' +
      socialLinks +
      '<li><a href="mailto:' +
      ORG.email +
      '" class="hover:text-white">' +
      ORG.email +
      "</a></li></ul></div>" +
      "</div>" +
      '<div class="border-t border-white/15"><div class="container-page flex flex-col items-center justify-between gap-3 py-6 text-sm text-periwinkle-100/70 sm:flex-row">' +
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
      { threshold: 0.05, rootMargin: "-80px" }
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
  var SESSION_KEY = "ay-intro-seen";
  function setupIntro() {
    var overlay = document.getElementById("ay-intro");
    if (!overlay) return;
    if (prefersReduced || sessionStorage.getItem(SESSION_KEY)) {
      overlay.parentNode.removeChild(overlay);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "hidden";
    window.setTimeout(function () {
      overlay.classList.add("intro-hide");
    }, 2200);
    overlay.addEventListener("transitionend", function () {
      document.body.style.overflow = "";
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    });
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
        var name = (form.querySelector('[name="name"]') || {}).value || "";
        var email = (form.querySelector('[name="email"]') || {}).value || "";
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
      });
    });
  }

  /* --- contact / board application forms ----------------------------------- */
  function setupForms() {
    document.querySelectorAll("[data-success-form]").forEach(function (root) {
      var form = root.querySelector("form");
      var success = root.querySelector("[data-success]");
      if (!form || !success) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        form.style.display = "none";
        success.style.display = "flex";
      });
      var reset = success.querySelector("[data-reset]");
      if (reset) {
        reset.addEventListener("click", function () {
          form.reset();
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
    setupIntro();
    setupReveal();
    setupCounters();
    setupVideos();
    setupLockedCurriculum();
    setupForms();
    setupHashScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
