document.addEventListener('DOMContentLoaded', () => {
  // Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  // Back to top button
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
    navbar.classList.toggle('scrolled', scrollTop > 60);
    backToTop.classList.toggle('visible', scrollTop > 400);
  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  function toggleMenu() {
    mobileMenu.classList.toggle('open');
    mobileOverlay.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  }
  hamburger.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', toggleMenu);
  mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.15 });
  reveals.forEach(el => revealObserver.observe(el));

  // Stats counter animation
  const statNumbers = document.querySelectorAll('.stat-item .number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        let count = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          count += step;
          if (count >= target) { count = target; clearInterval(timer); }
          el.textContent = count.toLocaleString() + suffix;
        }, 25);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => statsObserver.observe(el));

  // Testimonial slider
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.slider-dots button');
  const cards = document.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  const totalSlides = cards.length;

  function goToSlide(n) {
    currentSlide = (n + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }
  dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
  document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
  document.querySelector('.slider-arrow.next')?.addEventListener('click', () => goToSlide(currentSlide + 1));
  setInterval(() => goToSlide(currentSlide + 1), 5000);

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');
      // Close all
      document.querySelectorAll('.faq-item').forEach(fi => {
        fi.classList.remove('active');
        fi.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Form validation helpers
  function showError(input, msg) {
    const err = input.parentElement.querySelector('.error-msg');
    if (err) err.textContent = msg;
    input.style.borderColor = 'var(--error)';
  }
  function clearError(input) {
    const err = input.parentElement.querySelector('.error-msg');
    if (err) err.textContent = '';
    input.style.borderColor = '';
  }
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // Booking form
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = bookingForm.querySelectorAll('[required]');
      fields.forEach(f => {
        clearError(f);
        if (!f.value.trim()) { showError(f, 'This field is required'); valid = false; }
        else if (f.type === 'email' && !validateEmail(f.value)) { showError(f, 'Please enter a valid email'); valid = false; }
      });
      if (valid) {
        showToast('✓ Appointment request submitted successfully!');
        bookingForm.reset();
      }
    });
    bookingForm.querySelectorAll('input, select, textarea').forEach(f => {
      f.addEventListener('input', () => clearError(f));
    });
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = contactForm.querySelectorAll('[required]');
      fields.forEach(f => {
        clearError(f);
        if (!f.value.trim()) { showError(f, 'This field is required'); valid = false; }
        else if (f.type === 'email' && !validateEmail(f.value)) { showError(f, 'Please enter a valid email'); valid = false; }
      });
      if (valid) {
        showToast('✓ Message sent! We\'ll get back to you soon.');
        contactForm.reset();
      }
    });
  }
});
