document.addEventListener('DOMContentLoaded', () => {
  
  /* --- Mobile Menu --- */
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      mobileMenuBtn.innerHTML = isOpen 
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    });

    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
      });
    });
  }

  /* --- Floating Buttons & Scroll to Top --- */
  const floatingButtons = document.querySelector('.floating-buttons');
  if (floatingButtons) {
    floatingButtons.classList.remove('hidden');
  }

  const scrollTopBtn = document.querySelector('.btn-scroll-top');
  if (scrollTopBtn) {
    // Initial state
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
    
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Header Scroll Effect --- */
  const header = document.querySelector('.site-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      if (header) {
        header.classList.add('scrolled');
        header.classList.remove('transparent');
      }
    } else {
      if (header) {
        header.classList.remove('scrolled');
        if (document.body.classList.contains('has-transparent-header')) {
          header.classList.add('transparent');
        }
      }
    }

    // Scroll to Top Button Visibility
    if (scrollTopBtn) {
      if (window.scrollY > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  /* --- Cookie Consent --- */
  const cookieConsent = document.querySelector('.cookie-consent');
  const acceptCookiesBtn = document.querySelector('.btn-accept-cookies');

  if (cookieConsent && !localStorage.getItem('evaristo_cookie_consent')) {
    setTimeout(() => {
      cookieConsent.classList.add('visible');
    }, 1500);
  }

  if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
      localStorage.setItem('evaristo_cookie_consent', 'true');
      cookieConsent.classList.remove('visible');
    });
  }

  /* --- Home Page Carousel --- */
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  
  if (slides.length > 0) {
    const nextSlide = () => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    };

    setInterval(nextSlide, 5000);
  }

  /* --- Home Page "Leia Mais" --- */
  const readMoreBtn = document.querySelector('.btn-read-more');
  const moreText = document.querySelector('.more-text');

  if (readMoreBtn && moreText) {
    readMoreBtn.addEventListener('click', () => {
      moreText.classList.toggle('visible');
      readMoreBtn.textContent = moreText.classList.contains('visible') ? 'Ler Menos' : 'Leia Mais';
    });
  }

  /* --- Contact Form Success --- */
  const contactForm = document.querySelector('.contact-form');
  const successMessage = document.querySelector('.form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      if (successMessage) {
        successMessage.style.display = 'flex';
      }
    });
  }
});
