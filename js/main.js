// Mobile menu toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeBtn = document.getElementById('mobile-menu-close');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
  });
}

if (closeBtn && mobileMenu) {
  closeBtn.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
  });
}

// Sticky header subtle shadow on scroll
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  if (window.scrollY > 30) {
    header.classList.add('nav-sticky');
  } else {
    header.classList.remove('nav-sticky');
  }
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
  });
});
