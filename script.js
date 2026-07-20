document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loadingScreen');
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  window.setTimeout(() => {
    loadingScreen?.classList.add('hidden');
  }, 1300);

  const handlePointerMove = (event) => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorRing.style.left = `${event.clientX}px`;
    cursorRing.style.top = `${event.clientY}px`;
  };

  document.addEventListener('mousemove', handlePointerMove);

  document.querySelectorAll('a, button, .magnetic, .project-card, .service-card, .skill-card, .tech-pill').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width = '54px';
      cursorRing.style.height = '54px';
      cursorRing.style.borderColor = 'rgba(255,255,255,0.7)';
    });

    el.addEventListener('mouseleave', () => {
      cursorRing.style.width = '34px';
      cursorRing.style.height = '34px';
      cursorRing.style.borderColor = 'rgba(255,255,255,0.35)';
    });
  });

  menuToggle?.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const initReveal = () => {
    if (window.AOS) {
      AOS.init({
        duration: 800,
        offset: 60,
        once: true,
        easing: 'ease-out-cubic',
      });
      return;
    }

    const revealItems = document.querySelectorAll('[data-aos]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  };

  const initTyped = () => {
    const typedElement = document.getElementById('typed-text');
    if (!typedElement) return;

    if (window.Typed) {
      new Typed(typedElement, {
        strings: ['modern websites.', 'mobile apps.', 'beautiful digital experiences.', 'innovative products.'],
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 1200,
        loop: true,
      });
      return;
    }

    const phrases = ['modern websites.', 'mobile apps.', 'beautiful digital experiences.', 'innovative products.'];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];
      typedElement.textContent = deleting
        ? currentPhrase.slice(0, charIndex--)
        : currentPhrase.slice(0, charIndex++);

      if (!deleting && charIndex === currentPhrase.length + 1) {
        deleting = true;
        setTimeout(tick, 900);
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 200);
      } else {
        setTimeout(tick, deleting ? 35 : 80);
      }
    };

    tick();
  };

  const initParticles = () => {
    if (window.particlesJS) {
      particlesJS('particles-js', {
        particles: {
          number: { value: 60, density: { enable: true, value_area: 900 } },
          color: { value: ['#2563eb', '#22d3ee', '#8b5cf6'] },
          shape: { type: 'circle' },
          opacity: { value: 0.4, random: true },
          size: { value: 2, random: true },
          line_linked: { enable: true, distance: 140, color: '#ffffff', opacity: 0.08, width: 1 },
          move: { enable: true, speed: 1.2, direction: 'none', random: true, straight: false, out_mode: 'out' }
        },
        interactivity: {
          detect_on: 'canvas',
          events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
          modes: { grab: { distance: 180, line_linked: { opacity: 0.4 } }, push: { particles_nb: 3 } }
        },
        retina_detect: true
      });
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.id = 'fallback-canvas';
    document.getElementById('particles-js').appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1.2
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);
  };

  initReveal();
  initTyped();
  initParticles();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const progress = bar.getAttribute('data-progress');
        bar.style.width = `${progress}%`;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.7 });

  document.querySelectorAll('.skill-bar-fill').forEach((bar) => observer.observe(bar));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute('data-target'));
      let current = 0;
      const duration = 1400;
      const startTime = performance.now();
      const step = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        current = Math.round(target * progress);
        el.textContent = `${current}${target >= 100 ? '+' : ''}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.7 });

  document.querySelectorAll('.counter-value').forEach((counter) => counterObserver.observe(counter));

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((0.5 - (y / rect.height))) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      button.style.transform = `translate(${(x - rect.width / 2) / 12}px, ${(y - rect.height / 2) / 12}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section').forEach((section) => {
      gsap.fromTo(section, {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  }
});
