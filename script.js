(function () {
  // WhatsApp: the number is assembled at runtime so it never appears as text on the page
  // or as a plain string in the HTML. Country code 62 replaces the leading 0.
  var parts = ["62", "853", "7930", "5555"];
  var message = "Hello Fauzia, I visited your portfolio website and would like to get in touch.";
  var waUrl = "https://wa.me/" + parts.join("") + "?text=" + encodeURIComponent(message);

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Nav shadow on scroll
  var nav = document.getElementById("nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // Images: anything not yet uploaded to /assets is hidden instead of showing a broken icon.
  function onImage(img, ok, fail) {
    if (img.complete) { (img.naturalWidth > 0 ? ok : fail)(); return; }
    img.addEventListener("load", ok, { once: true });
    img.addEventListener("error", fail, { once: true });
  }

  var avatarImg = document.querySelector("[data-avatar]");
  if (avatarImg) {
    onImage(avatarImg, function () {}, function () { avatarImg.parentElement.classList.add("no-photo"); });
  }

  document.querySelectorAll(".gallery").forEach(function (gallery) {
    var imgs = gallery.querySelectorAll("img");
    var pending = imgs.length;
    var loaded = 0;
    var done = function () {
      pending -= 1;
      if (pending > 0) return;
      if (loaded === 0) {
        gallery.style.display = "none";
        var project = gallery.closest(".project");
        if (project) project.classList.add("no-media");
      }
    };
    // Load gallery images eagerly so empty galleries collapse before they scroll into view.
    imgs.forEach(function (img) {
      img.loading = "eager";
      onImage(img, function () { loaded += 1; done(); }, function () { img.remove(); done(); });
    });
  });

  document.querySelectorAll(".thumb img").forEach(function (img) {
    onImage(img, function () {}, function () { img.parentElement.classList.add("missing"); });
  });

  // Lightbox
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox.querySelector("img");
  var closeLightbox = function () { lightbox.hidden = true; lightboxImg.src = ""; document.body.style.overflow = ""; };
  document.addEventListener("click", function (e) {
    var img = e.target.closest(".gallery img, .thumb img");
    if (!img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
  lightbox.addEventListener("click", function (e) { if (e.target !== lightboxImg) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
