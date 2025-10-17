document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initCarousel();
  initServiceCards();
});

function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      navMenu.classList.remove('active');
    });
  });

  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (correspondingLink) {
          correspondingLink.classList.add('active');
        }
      }
    });
  });
}

function initScrollEffects() {
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.service-card, .work-item, .blog-post, .testimonial-card');
  animatedElements.forEach(el => observer.observe(el));
}

function initCarousel() {
  const carouselContainer = document.getElementById('carouselContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const workItems = [
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      type: 'content',
      title: 'Dribble basket balls',
      description: 'Lorem ipsum dolor sit amet, consectetur, lobor necestaty elit, ied do pluma lacere.'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/5935791/pexels-photo-5935791.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      type: 'content',
      title: 'Creative Solutions',
      description: 'Innovative designs that stand out and make an impact in the digital world.'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  let currentIndex = 0;

  function renderCarousel() {
    carouselContainer.innerHTML = '';
    const itemsToShow = window.innerWidth <= 768 ? 1 : 3;

    for (let i = 0; i < itemsToShow; i++) {
      const itemIndex = (currentIndex + i) % workItems.length;
      const item = workItems[itemIndex];
      const workItem = document.createElement('div');
      workItem.className = 'work-item';

      if (item.type === 'image') {
        workItem.innerHTML = `<img src="${item.src}" alt="Work ${itemIndex + 1}">`;
      } else {
        workItem.innerHTML = `
          <div class="work-content-dark">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="work-actions">
              <button class="icon-btn orange"><i class="fas fa-link"></i></button>
              <button class="icon-btn"><i class="fas fa-search"></i></button>
            </div>
          </div>
        `;
      }

      carouselContainer.appendChild(workItem);
    }
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + workItems.length) % workItems.length;
    carouselContainer.style.opacity = '0';
    setTimeout(() => {
      renderCarousel();
      carouselContainer.style.opacity = '1';
    }, 200);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % workItems.length;
    carouselContainer.style.opacity = '0';
    setTimeout(() => {
      renderCarousel();
      carouselContainer.style.opacity = '1';
    }, 200);
  });

  carouselContainer.style.transition = 'opacity 0.3s ease';

  renderCarousel();

  window.addEventListener('resize', renderCarousel);
}

function initServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.style.transform = '';
      }, 200);

      const serviceType = card.getAttribute('data-service');
      console.log(`Service clicked: ${serviceType}`);
    });

    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.service-icon');
      icon.style.animation = 'none';
      setTimeout(() => {
        icon.style.animation = '';
      }, 10);
    });
  });
}

const flickrImages = document.querySelectorAll('.flickr-gallery img');
flickrImages.forEach(img => {
  img.addEventListener('click', () => {
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: pointer;
      animation: fadeIn 0.3s ease;
    `;

    const modalImg = document.createElement('img');
    modalImg.src = img.src.replace('w=80', 'w=800');
    modalImg.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      object-fit: contain;
      animation: zoomIn 0.3s ease;
    `;

    modal.appendChild(modalImg);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    modal.addEventListener('click', () => {
      modal.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(modal);
        document.body.style.overflow = '';
      }, 300);
    });
  });
});

const style = document.createElement('style');
style.textContent = `
  @keyframes zoomIn {
    from {
      transform: scale(0.5);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;
  document.head.appendChild(style);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");

  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

