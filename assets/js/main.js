/**
 * RBM Driving School - Main Script
 * Handles Tailwind config, navigation, scroll reveal, and booking form.
 */

/* Tailwind CDN configuration */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E10600',
          redDark: '#B30500',
          ink: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0,0,0,0.15)',
        ring: '0 0 0 4px rgba(225,6,0,0.15)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        floaty: 'floaty 3s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s ease-out both',
      },
    },
  },
};

/* DOM behaviour */
document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation
  const navBtn = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navBtn && mobileMenu) {
    navBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      navBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        navBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sticky header shadow on scroll
  const nav = document.getElementById('site-nav');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 10) {
      nav.classList.add('shadow-soft');
    } else {
      nav.classList.remove('shadow-soft');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('in'));
  }

  // Booking form -> WhatsApp handoff
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = new FormData(bookingForm);
      const name = String(form.get('name') || '').trim();
      const phone = String(form.get('phone') || '').trim();
      const area = String(form.get('area') || '').trim();
      const service = String(form.get('service') || '').trim();
      const message = String(form.get('message') || '').trim();

      const lines = [
        'Hi RBM Driving School, I would like to book driving lessons.',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Area: ${area || 'Not provided'}`,
        `Service: ${service}`,
      ];

      if (message) {
        lines.push(`Message: ${message}`);
      }

      const text = encodeURIComponent(lines.join('\n'));
      window.open(`https://wa.me/447549500333?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }
});
