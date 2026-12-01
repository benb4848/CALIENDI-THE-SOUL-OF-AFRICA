/**
 * LE CALIENDI — BAR • RESTAURANT • MAQUIS • TRAITEUR
 * Scripts interactifs & Expérience Utilisateur
 * Conçu par BUILD YOURSELF
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. GESTION DU HEADER STICKY & SCROLL
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 1b. HERO PARALLAX / LOAD ANIMATION
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    setTimeout(() => {
      heroSection.classList.add('hero-loaded');
    }, 100);
  }

  // 2. MENU MOBILE HAMBURGER
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      hamburgerBtn.classList.toggle('active');
    });

    // Fermer le menu lors du clic sur un lien
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburgerBtn.classList.remove('active');
      });
    });
  }

  // 3. FILTRAGE DYNAMIQUE DU MENU CARTE AFRIQUE
  const filterButtons = document.querySelectorAll('.menu-tab-btn');
  const menuCards = document.querySelectorAll('.menu-photo-tile, .menu-card');
  const menuFlyerWrapper = document.getElementById('menuFlyerWrapper');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // La Carte Officielle reste toujours visible à droite (PC) et en haut (mobile)
      if (menuFlyerWrapper) {
        menuFlyerWrapper.style.display = 'block';
      }

      if (filterValue === 'menu-flyer') {
        // Défilement doux vers la Carte Officielle avec mise en valeur
        if (menuFlyerWrapper) {
          menuFlyerWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          const flyerCard = menuFlyerWrapper.querySelector('.menu-flyer-container');
          if (flyerCard) {
            flyerCard.classList.add('highlight-pulse');
            setTimeout(() => flyerCard.classList.remove('highlight-pulse'), 1400);
          }
        }
      } else if (filterValue === 'all') {
        menuCards.forEach(card => {
          card.style.display = 'block';
          card.style.animation = 'fadeInCard 0.35s ease forwards';
        });
      } else {
        menuCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (category === filterValue) {
            card.style.display = 'block';
            card.style.animation = 'fadeInCard 0.35s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      }
    });
  });

  // 3.B FILTRAGE DYNAMIQUE DE LA GALERIE PHOTOS
  const galleryFilterBtns = document.querySelectorAll('.gallery-tab-btn');
  const galleryGridItems = document.querySelectorAll('#galleryGrid .gallery-item');

  if (galleryFilterBtns.length > 0 && galleryGridItems.length > 0) {
    galleryFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        galleryFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.getAttribute('data-filter');

        galleryGridItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (filterVal === 'all' || itemCat === filterVal) {
            item.style.display = 'block';
            item.style.animation = 'fadeInCard 0.35s ease forwards';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 4. GESTION DU FORMULAIRE DE RÉSERVATION AVEC CONFIRMATION WHATSAPP
  const reservationForm = document.getElementById('reservationForm');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const submitResBtn = document.getElementById('submitResBtn');

  // Initialiser la date par défaut à aujourd'hui
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Récupération des valeurs du formulaire
      const name = document.getElementById('resName').value.trim();
      const phone = document.getElementById('resPhone').value.trim();
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const guests = document.getElementById('resGuests').value;
      const type = document.getElementById('resType').value;
      const notes = document.getElementById('resNotes').value.trim();

      // Construction du message WhatsApp préformaté
      const waMessage = 
        `🍽️ *NOUVELLE RÉSERVATION - LE CALIENDI*\n\n` +
        `👤 *Nom :* ${name}\n` +
        `📞 *Téléphone :* ${phone}\n` +
        `📅 *Date :* ${date}\n` +
        `⏰ *Heure :* ${time}\n` +
        `👥 *Nombre de personnes :* ${guests}\n` +
        `🎉 *Type :* ${type}\n` +
        (notes ? `📝 *Précisions :* ${notes}\n\n` : `\n`) +
        `_Envoyé depuis le site vitrine officiel Le Caliendi_`;

      const encodedMessage = encodeURIComponent(waMessage);
      const waUrl = `https://wa.me/22891484841?text=${encodedMessage}`;

      // Ouverture directe dans le clic utilisateur (évite le blocage des pop-ups sur téléphone)
      window.open(waUrl, '_blank', 'noopener');

      // Affichage du message de confirmation visuelle avec lien direct sécurisé (sans innerHTML)
      if (formSuccessMessage) {
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-circle-check';

        const textWrap = document.createElement('div');
        textWrap.appendChild(document.createTextNode('Merci ! Votre demande est prête. '));

        const waFallbackLink = document.createElement('a');
        waFallbackLink.href = waUrl;
        waFallbackLink.target = '_blank';
        waFallbackLink.rel = 'noopener noreferrer';
        waFallbackLink.style.color = '#065F46';
        waFallbackLink.style.textDecoration = 'underline';
        waFallbackLink.style.fontWeight = '700';
        waFallbackLink.textContent = 'Ouvrir WhatsApp maintenant';

        textWrap.appendChild(waFallbackLink);
        formSuccessMessage.replaceChildren(icon, textWrap);
        formSuccessMessage.classList.remove('d-none');
      }

      if (submitResBtn) {
        const btnIcon = document.createElement('i');
        btnIcon.className = 'fa-solid fa-check';
        submitResBtn.replaceChildren(btnIcon, document.createTextNode(' Réservation envoyée !'));
        submitResBtn.style.backgroundColor = '#25D366';
      }
    });
  }

  // 5. LIGHTBOX MODAL POUR LA GALERIE PHOTOS
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightboxModal && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('.gallery-thumb');
        if (img) {
          lightboxImg.src = img.src;
          lightboxModal.style.display = 'flex';
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.style.display = 'none';
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.style.display = 'none';
      }
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.style.display === 'flex') {
        lightboxModal.style.display = 'none';
      }
    });
  }

  // 6. POPUP TOOLTIP WHATSAPP FLOTTANT (Auto-fermeture après 8 secondes)
  const waTooltip = document.getElementById('waTooltip');
  if (waTooltip) {
    setTimeout(() => {
      waTooltip.style.transition = 'opacity 0.6s ease';
      waTooltip.style.opacity = '0';
      setTimeout(() => {
        waTooltip.style.display = 'none';
      }, 600);
    }, 8000);
  }

  // 7. HIGHLIGHT ACTIF SUR NAVIGATION AU SCROLL (Un seul lien actif à la fois)
  const sections = document.querySelectorAll('section[id]');
  const updateActiveNavLink = () => {
    const scrollY = window.pageYOffset;
    let current = 'hero';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 130;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop) {
        current = sectionId;
      }
    });

    // Si la section active (ex: reservation) n'a pas de lien direct dans le menu, garder le lien correspondant le plus proche
    const navTarget = current === 'reservation' ? 'contact' : current;

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${navTarget}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // 8. SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate only once
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything for older browsers
    revealElements.forEach(el => el.classList.add('visible'));
  }
});
