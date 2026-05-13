(function () {
  var params = new URLSearchParams(window.location.search);
  var name = params.get("name");
  if (name) {
    var trimmed = name.trim().slice(0, 48);
    if (trimmed) {
      document.querySelectorAll("[data-honoree]").forEach(function (el) {
        el.textContent = trimmed;
      });
    }
  }

  var nav = document.querySelector(".site-nav");
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll(".nav-links a[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) {
        a.classList.add("is-active");
      }
    });
  }

  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 24) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
