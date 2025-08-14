// Navigation toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Scroll animations
const fadeElements = document.querySelectorAll('.fade-in');

function checkFade() {
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const isVisible = elementTop < window.innerHeight - 100 && elementBottom > 0;

    if (isVisible) {
      element.classList.add('visible');
    }
  });
}

// Initial check
checkFade();

// Check on scroll
window.addEventListener('scroll', checkFade);

// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.padding = '10px 0';
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.padding = '15px 0';
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
});

// Testimonials slider
// const testimonialsSlider = document.getElementById('testimonials-slider');
// const sliderDots = document.querySelectorAll('.slider-dot');
// let currentSlide = 0;

// function goToSlide(index) {
//   testimonialsSlider.style.transform = `translateX(-${index * 100}%)`;

//   // Update dots
//   sliderDots.forEach(dot => dot.classList.remove('active'));
//   sliderDots[index].classList.add('active');

//   currentSlide = index;
// }

// // Dot navigation
// sliderDots.forEach(dot => {
//   dot.addEventListener('click', () => {
//     const slideIndex = parseInt(dot.getAttribute('data-index'));
//     goToSlide(slideIndex);
//   });
// });

// // Auto slide
// setInterval(() => {
//   const nextSlide = (currentSlide + 1) % sliderDots.length;
//   goToSlide(nextSlide);
// }, 5000);

// Custom cursor
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.cursor-dot');

if (window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';

    // Delay cursor movement
    setTimeout(() => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }, 100);

    // Instant dot movement
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  });

  // Link hover effect
  document.querySelectorAll('a, button, .slider-dot').forEach(link => {
    link.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursor.style.opacity = '0.5';
    });

    link.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.opacity = '1';
    });
  });
}

// Contact form submission
const contactForm = document.getElementById('contact-form');
const formModal = document.getElementById('form-modal');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Show loading state
  modalBody.innerHTML = `
          <div style="display:flex;justify-content:center;padding:30px 0;">
            <div class="loading"><div></div><div></div><div></div><div></div></div>
          </div>
        `;

  formModal.classList.add('active');

  // Simulate API call
  setTimeout(() => {
    // Show success message
    modalBody.innerHTML = `
          <div class="success-message">
            <div class="success-icon">
              <i class="fas fa-circle-exclamation"></i>
            </div>
            <h3 class="success-title">Formulario temporalmente fuera de servicio</h3>
            <p>Gracias${name ? `, ${name}` : ''}. Por el momento estamos realizando mantenimiento y no podemos recibir mensajes desde este formulario.</p>
            <p>Puedes contactarme por correo o a través de mis redes sociales que se encuentran al final de esta página</p>
          </div>
        `;

    // Reset form
    contactForm.reset();
  }, 1500);
});

modalClose.addEventListener('click', () => {
  formModal.classList.remove('active');
});

// Close modal when clicking outside
formModal.addEventListener('click', (e) => {
  if (e.target === formModal) {
    formModal.classList.remove('active');
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('current-year').textContent = new Date().getFullYear();
});