document.addEventListener('DOMContentLoaded', () => {

  // Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.transition = 'opacity 0.5s ease';
      preloader.style.opacity = '0';
      setTimeout(() => preloader.style.display = 'none', 500);
    });
    setTimeout(() => {
      preloader.style.transition = 'opacity 0.5s ease';
      preloader.style.opacity = '0';
      setTimeout(() => preloader.style.display = 'none', 500);
    }, 1500);
  }

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  const backToTop = document.getElementById('back-to-top');

  function updateNavbar() {
    const scrollY = window.scrollY;

    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    if (backToTop) {
      if (scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    }
  }

  updateNavbar();
  window.addEventListener('scroll', updateNavbar);

  // Back to Top
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Hamburger
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const dashSidebar = document.querySelector('.dash-sidebar');
  const isDashboard = !!dashSidebar;

  const menuOverlay = document.createElement('div');
  menuOverlay.className = isDashboard ? 'dash-overlay' : 'nav-overlay';
  document.body.appendChild(menuOverlay);

  const menuTarget = isDashboard ? dashSidebar : navLinks;

  function closeMenu() {
    menuTarget.classList.remove('active');
    hamburger.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMenu() {
    menuTarget.classList.add('active');
    hamburger.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (hamburger && menuTarget) {
    hamburger.addEventListener('click', () => {
      if (menuTarget.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuOverlay.addEventListener('click', closeMenu);

    const linkSelector = isDashboard ? '.dash-sidebar a' : '.nav-links a';
    document.querySelectorAll(linkSelector).forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-up').forEach(el => {
    observer.observe(el);
  });

  // Counter Animation
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      element.textContent = Math.floor(current) + '+';
    }, 20);
  }

  // Event Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventCards = document.querySelectorAll('.event-list-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      eventCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'grid';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        openLightbox(img.src);
      }
    });
  });

  function openLightbox(src) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `
      <span class="lightbox-close">&times;</span>
      <img src="${src}" alt="Gallery Image" class="lightbox-img">
    `;

    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      background: 'rgba(0,0,0,0.9)',
      zIndex: '9999',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: '0',
      transition: 'opacity 0.3s ease',
      cursor: 'pointer'
    });

    const imgStyle = overlay.querySelector('img').style;
    Object.assign(imgStyle, {
      maxWidth: '90%',
      maxHeight: '90%',
      borderRadius: '10px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      transform: 'scale(0.8)',
      transition: 'transform 0.3s ease'
    });

    const closeBtn = overlay.querySelector('.lightbox-close');
    Object.assign(closeBtn.style, {
      position: 'absolute',
      top: '30px',
      right: '50px',
      fontSize: '3rem',
      color: '#fff',
      cursor: 'pointer',
      zIndex: '10000'
    });

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      overlay.querySelector('img').style.transform = 'scale(1)';
    });

    const close = () => {
      overlay.style.opacity = '0';
      overlay.querySelector('img').style.transform = 'scale(0.8)';
      setTimeout(() => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
      }, 300);
    };

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Testimonials stay static on mobile to avoid unwanted horizontal sliding

  // Parallax effect on hero
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const heroImage = hero.querySelector('.hero-image');
      if (heroImage && scrolled < hero.offsetHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.08}px)`;
      }
    });
  }

});


// Final cleanup for mobile dashboard menu and duplicate password-eye buttons
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.password-wrapper').forEach(wrapper => {
    const buttons = wrapper.querySelectorAll('.toggle-pw');
    buttons.forEach((btn, index) => { if (index > 0) btn.remove(); });
  });
});
