const body = document.body;
const page = body.dataset.page;

document.querySelectorAll('[data-nav-link]').forEach((link) => {
  if (link.dataset.page === page) {
    link.classList.add('active');
  }
});

const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const mobileOverlay = document.querySelector('[data-mobile-overlay]');

const toggleMobileMenu = () => {
  if (!mobileMenu) return;
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  mobileOverlay?.classList.toggle('hidden');
  document.body.classList.toggle('overflow-hidden', isHidden);
  if (menuToggle) {
    menuToggle.setAttribute('aria-expanded', String(isHidden));
  }
};

menuToggle?.addEventListener('click', toggleMobileMenu);
mobileOverlay?.addEventListener('click', toggleMobileMenu);

document.querySelectorAll('[data-mobile-menu] a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 1025) {
      toggleMobileMenu();
    }
  });
});

const slides = document.querySelectorAll('[data-slide]');
const indicators = document.querySelectorAll('[data-slide-indicator]');
const prevBtn = document.querySelector('[data-slide-prev]');
const nextBtn = document.querySelector('[data-slide-next]');
let currentSlide = 0;
let slideInterval;

const activateSlide = (index) => {
  if (!slides.length) return;
  slides.forEach((slide, i) => {
    slide.classList.toggle('hidden', i !== index);
    slide.classList.toggle('active', i === index);
  });
  indicators.forEach((indicator, i) => {
    indicator.classList.toggle('active', i === index);
    indicator.setAttribute('aria-current', i === index ? 'true' : 'false');
  });
  currentSlide = index;
};

const startSlider = () => {
  if (slides.length <= 1) return;
  slideInterval = setInterval(() => {
    const nextIndex = (currentSlide + 1) % slides.length;
    activateSlide(nextIndex);
  }, 7000);
};

const resetSlider = () => {
  if (slideInterval) {
    clearInterval(slideInterval);
    startSlider();
  }
};

prevBtn?.addEventListener('click', () => {
  const nextIndex = (currentSlide - 1 + slides.length) % slides.length;
  activateSlide(nextIndex);
  resetSlider();
});

nextBtn?.addEventListener('click', () => {
  const nextIndex = (currentSlide + 1) % slides.length;
  activateSlide(nextIndex);
  resetSlider();
});

indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    activateSlide(index);
    resetSlider();
  });
});

if (slides.length) {
  slides.forEach((slide, index) => {
    slide.classList.toggle('hidden', index !== 0);
  });
  activateSlide(0);
  startSlider();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const logoSource = window.MIDAEON_LOGO_SRC;
if (logoSource) {
  document.querySelectorAll('[data-logo]').forEach((img) => {
    if (img.getAttribute('src') !== logoSource) {
      img.setAttribute('src', logoSource);
    }
  });
}
