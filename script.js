document.addEventListener("DOMContentLoaded", function () {
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  function getTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    return t === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (e) {}
    var nav = document.getElementById("siteNav");
    if (nav) {
      nav.classList.remove("navbar-dark", "navbar-light");
      nav.classList.add(theme === "light" ? "navbar-light" : "navbar-dark");
    }
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  applyTheme(getTheme());

  var themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }

  var pageRoot = document.getElementById("pageRoot");
  if (pageRoot && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        pageRoot.classList.add("page-ready");
      });
    });
  } else if (pageRoot) {
    pageRoot.classList.add("page-ready");
  }

  function isInternalHtmlLink(href) {
    if (!href || href === "#") return false;
    if (href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return false;
    if (/^https?:\/\//i.test(href)) return false;
    return /\.html($|[?#])/i.test(href);
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    if (a.getAttribute("target") === "_blank") return;
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var href = a.getAttribute("href");
    if (!isInternalHtmlLink(href)) return;
    e.preventDefault();
    var root = document.getElementById("pageRoot");
    var overlay = document.getElementById("pageOverlay");
    if (root) root.classList.remove("page-ready");
    if (root) root.classList.add("page-leaving");
    if (overlay) overlay.classList.add("is-visible");
    window.setTimeout(function () {
      window.location.href = href;
    }, 400);
  });

  var form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      event.preventDefault();
      alert("Please fill in all required fields.");
      return;
    }

    if (message.value.trim().length < 10) {
      event.preventDefault();
      alert("Message should be at least 10 characters.");
    }
  });
});
