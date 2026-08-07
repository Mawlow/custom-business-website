(() => {
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navMobile = document.getElementById("navMobile");
  const glow = document.querySelector(".cursor-glow");
  const reveals = document.querySelectorAll(".reveal");
  const filters = document.querySelectorAll(".filter");
  const masonryItems = document.querySelectorAll(".masonry__item");

  document.body.classList.add("is-ready");

  // Sticky nav state
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const closeMenu = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navMobile.hidden = true;
  };

  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navMobile.hidden = !open;
  });

  navMobile?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Soft cursor glow (desktop)
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
      },
      { passive: true }
    );

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      requestAnimationFrame(tick);
    };
    tick();
  }

  // Scroll reveals
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Hero content visible on load
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 180 + i * 120);
  });

  // Portfolio filters
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const key = btn.dataset.filter;

      masonryItems.forEach((item) => {
        const match = key === "all" || item.dataset.category === key;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Soft parallax on portrait
  const heroImage = document.querySelector(".hero__image");
  if (heroImage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroImage.style.transform = `translateY(${y * -0.08}px)`;
      },
      { passive: true }
    );
  }

  // Smooth close mobile on resize up
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 960) closeMenu();
  });
})();
