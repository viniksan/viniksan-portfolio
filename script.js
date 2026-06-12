// script.js adds interactive behavior for smooth scrolling, responsive navigation, and contact form handling.

// Wait for the page content to load before using DOM elements.
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.navbar nav a');
  const nav = document.querySelector('.navbar nav');
  const navToggle = document.getElementById('navToggle');
  const sections = document.querySelectorAll('section[id]');

  // Smooth scrolling for internal page links.
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }

      if (nav && nav.classList.contains('show')) {
        nav.classList.remove('show');
      }
    });
  });

  // Toggle navigation menu on mobile devices.
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (nav) {
        nav.classList.toggle('show');
      }
    });
  }

  // Highlight active section link while scrolling.
  function updateActiveLink() {
    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const matchingLink = document.querySelector(`.navbar nav a[href="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // Contact form submission handling (frontend only).
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formMessage.textContent = 'Please fill in all fields before sending your message.';
        formMessage.style.color = '#b91c1c';
        return;
      }

      formMessage.textContent = `Thank you, ${name}! Your message has been recorded successfully.`;
      formMessage.style.color = '#166534';
      contactForm.reset();
    });
  }
});
