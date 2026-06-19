document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const navbarCollapse = document.getElementById('navbarNav');

  // ---------- 1. Shrink navbar on scroll ----------
  function handleNavbarShrink() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }

  // ---------- 2. Smooth scroll for nav links ----------
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();

          const navbarHeight = navbar.offsetHeight;
          const targetPosition =
            target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Collapse mobile menu after clicking a link
          if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
            bsCollapse.hide();
          }
        }
      }
    });
  });

  // ---------- 3. Scroll-spy: highlight active nav link ----------
  function handleScrollSpy() {
    const navbarHeight = navbar.offsetHeight;
    let currentSectionId = '';

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top - navbarHeight - 10;
      if (sectionTop <= 0) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // ---------- Scroll listener (runs both effects) ----------
  function onScroll() {
    handleNavbarShrink();
    handleScrollSpy();
  }

  window.addEventListener('scroll', onScroll);

  // Run once on load in case the page is refreshed mid-scroll
  onScroll();
});