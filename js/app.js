(function () {
  'use strict';

  /* ===========================================================
     LANG MANAGER
     =========================================================== */
  const LangManager = {
    current: 'es',

    init() {
      const saved = localStorage.getItem('lang');
      if (saved && window.TRANSLATIONS[saved]) {
        this.current = saved;
      }
      document.documentElement.lang = this.current;
      this.updateDOM();
      this.updateSwitcherUI();
      this._bindSwitcher();
    },

    setLang(lang) {
      if (!window.TRANSLATIONS[lang]) return;
      this.current = lang;
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang;
      this.updateDOM();
      this.updateSwitcherUI();
      PropertyManager.renderCards();
      if (PropertyManager.openPropertyId) {
        const prop = window.PROPERTIES.find(p => p.id === PropertyManager.openPropertyId);
        if (prop) PropertyManager.fillModal(prop);
      }
    },

    t(key) {
      const keys = key.split('.');
      let val = window.TRANSLATIONS[this.current];
      for (const k of keys) {
        if (val == null) return key;
        val = val[k];
      }
      return val != null ? val : key;
    },

    updateDOM() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = this.t(key);
        if (text !== key) el.textContent = text;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const text = this.t(key);
        if (text !== key) el.placeholder = text;
      });

      document.querySelectorAll('[data-i18n-value]').forEach(el => {
        const key = el.getAttribute('data-i18n-value');
        const text = this.t(key);
        if (text !== key) el.value = text;
      });
    },

    updateSwitcherUI() {
      const current = document.getElementById('langCurrent');
      if (current) current.textContent = this.current.toUpperCase();

      document.querySelectorAll('.lang-switcher__option').forEach(btn => {
        btn.classList.toggle('lang-switcher__option--active', btn.dataset.lang === this.current);
      });
    },

    _bindSwitcher() {
      const btn = document.getElementById('langBtn');
      const dropdown = document.getElementById('langDropdown');

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = dropdown.classList.toggle('lang-switcher__dropdown--open');
        btn.setAttribute('aria-expanded', open);
      });

      document.querySelectorAll('.lang-switcher__option').forEach(option => {
        option.addEventListener('click', () => {
          this.setLang(option.dataset.lang);
          dropdown.classList.remove('lang-switcher__dropdown--open');
          btn.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', () => {
        dropdown.classList.remove('lang-switcher__dropdown--open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  };

  /* ===========================================================
     SCROLL REVEAL MANAGER
     =========================================================== */
  const ScrollRevealManager = {
    init() {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      // Observe all reveal elements
      document.querySelectorAll('.reveal-on-scroll, .reveal-from-left, .reveal-from-right, .reveal-scale').forEach(el => {
        observer.observe(el);
      });

      // Stagger children within .reveal-stagger containers
      document.querySelectorAll('.reveal-stagger').forEach(container => {
        const children = container.children;
        Array.from(children).forEach((child, i) => {
          child.classList.add('reveal-on-scroll');
          child.style.transitionDelay = `${i * 120}ms`;
          observer.observe(child);
        });
      });
    }
  };

  /* ===========================================================
     PROPERTY MANAGER
     =========================================================== */
  const PropertyManager = {
    openPropertyId: null,
    carouselIndex: 0,
    carouselImages: [],
    focusTrapElements: [],
    previousFocus: null,

    init() {
      this.renderCards();
      this._bindModal();
    },

    renderCards() {
      const grid = document.getElementById('propertiesGrid');
      if (!grid) return;
      const lang = LangManager.current;
      grid.innerHTML = '';

      window.PROPERTIES.forEach(prop => {
        const card = document.createElement('article');
        card.className = 'property-card' + (prop.featured ? ' property-card--featured' : '');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', prop.name);

        const priceText = prop.price
          ? '€' + prop.price.toLocaleString('es-ES')
          : LangManager.t('properties.priceOnRequest');

        card.innerHTML = `
          <div class="property-card__image-wrapper">
            <img src="${prop.thumbnail}" alt="${prop.name}" class="property-card__image" loading="lazy">
            ${prop.featured ? `<span class="property-card__badge">${LangManager.t('properties.featured')}</span>` : ''}
          </div>
          <div class="property-card__body">
            <h3 class="property-card__name">${prop.name}</h3>
            <p class="property-card__location">${prop.location[lang]}</p>
            <p class="property-card__price">${priceText}</p>
            <div class="property-card__specs">
              <span class="property-card__spec">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7"/><path d="M21 7H3l2-4h14l2 4z"/><path d="M12 4v16"/></svg>
                ${prop.specs.beds} ${LangManager.t('properties.beds')}
              </span>
              <span class="property-card__spec">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a1 1 0 011 1v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a1 1 0 011-1z"/><path d="M6 12V5a2 2 0 012-2h3v2.25A1.75 1.75 0 0012.75 7h0A1.75 1.75 0 0014.5 5.25V3"/></svg>
                ${prop.specs.baths} ${LangManager.t('properties.baths')}
              </span>
              <span class="property-card__spec">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 3v18"/></svg>
                ${prop.specs.area} m²
              </span>
            </div>
            <span class="property-card__cta">${LangManager.t('properties.viewDetails')}</span>
          </div>
        `;

        const openModal = () => this.openModal(prop);
        card.addEventListener('click', openModal);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
          }
        });

        grid.appendChild(card);
      });

      // Re-init scroll reveals for dynamically added cards
      ScrollRevealManager.init();
    },

    openModal(prop) {
      this.previousFocus = document.activeElement;
      this.openPropertyId = prop.id;
      this.fillModal(prop);
      const modal = document.getElementById('propertyModal');
      modal.hidden = false;
      document.body.classList.add('modal-open');
      this._setupFocusTrap(modal);
      document.getElementById('modalClose').focus();
    },

    closeModal() {
      const modal = document.getElementById('propertyModal');
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      this.openPropertyId = null;
      this._removeFocusTrap();
      if (this.previousFocus) {
        this.previousFocus.focus();
      }
    },

    fillModal(prop) {
      const lang = LangManager.current;

      // Title, location, price
      document.getElementById('modalTitle').textContent = prop.name;
      document.getElementById('modalLocation').textContent = prop.location[lang];

      const priceText = prop.price
        ? '€' + prop.price.toLocaleString('es-ES')
        : LangManager.t('properties.priceOnRequest');
      document.getElementById('modalPrice').textContent = priceText;

      // Carousel
      this.carouselImages = prop.images;
      this.carouselIndex = 0;
      const track = document.getElementById('carouselTrack');
      track.innerHTML = prop.images.map(src =>
        `<div class="carousel__slide"><img src="${src}" alt="${prop.name}" loading="lazy"></div>`
      ).join('');
      this._updateCarousel();
      this._renderDots();

      // Specs
      const specsContainer = document.getElementById('modalSpecs');
      let specsHTML = `
        <span class="modal__spec">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7"/><path d="M21 7H3l2-4h14l2 4z"/><path d="M12 4v16"/></svg>
          ${prop.specs.beds} ${LangManager.t('properties.beds')}
        </span>
        <span class="modal__spec">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a1 1 0 011 1v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a1 1 0 011-1z"/><path d="M6 12V5a2 2 0 012-2h3v2.25A1.75 1.75 0 0012.75 7h0A1.75 1.75 0 0014.5 5.25V3"/></svg>
          ${prop.specs.baths} ${LangManager.t('properties.baths')}
        </span>
        <span class="modal__spec">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 3v18"/></svg>
          ${prop.specs.area} m²
        </span>
      `;
      if (prop.specs.terrace) {
        specsHTML += `
          <span class="modal__spec">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>
            ${LangManager.t('modal.terrace')}: ${prop.specs.terrace} m²
          </span>
        `;
      }
      if (prop.specs.patio) {
        specsHTML += `
          <span class="modal__spec">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/></svg>
            ${LangManager.t('modal.patio')}: ${prop.specs.patio} m²
          </span>
        `;
      }
      specsContainer.innerHTML = specsHTML;

      // Description
      document.getElementById('modalDescription').textContent = prop.description[lang];

      // Features
      const featuresEl = document.getElementById('modalFeatures');
      featuresEl.innerHTML = (prop.features[lang] || []).map(f => `<li>${f}</li>`).join('');

      // Community features
      const communityEl = document.getElementById('modalCommunity');
      communityEl.innerHTML = (prop.communityFeatures || []).map(key =>
        `<span class="modal__community-badge">${LangManager.t('modal.' + key)}</span>`
      ).join('');

      // Property field in modal form
      document.getElementById('modalPropertyField').value = prop.name;

      // Update i18n in modal
      LangManager.updateDOM();
    },

    _updateCarousel() {
      const track = document.getElementById('carouselTrack');
      track.style.transform = `translateX(-${this.carouselIndex * 100}%)`;
      this._updateDots();
    },

    _renderDots() {
      const dotsContainer = document.getElementById('carouselDots');
      dotsContainer.innerHTML = this.carouselImages.map((_, i) =>
        `<button class="carousel__dot ${i === this.carouselIndex ? 'carousel__dot--active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
      ).join('');

      dotsContainer.querySelectorAll('.carousel__dot').forEach(dot => {
        dot.addEventListener('click', () => {
          this.carouselIndex = parseInt(dot.dataset.slide, 10);
          this._updateCarousel();
        });
      });
    },

    _updateDots() {
      document.querySelectorAll('.carousel__dot').forEach((dot, i) => {
        dot.classList.toggle('carousel__dot--active', i === this.carouselIndex);
      });
    },

    _bindModal() {
      // Close button
      document.getElementById('modalClose').addEventListener('click', () => this.closeModal());

      // Backdrop click
      document.getElementById('modalBackdrop').addEventListener('click', () => this.closeModal());

      // Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.openPropertyId) {
          this.closeModal();
        }
      });

      // Carousel nav
      document.getElementById('carouselPrev').addEventListener('click', () => {
        this.carouselIndex = (this.carouselIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
        this._updateCarousel();
      });

      document.getElementById('carouselNext').addEventListener('click', () => {
        this.carouselIndex = (this.carouselIndex + 1) % this.carouselImages.length;
        this._updateCarousel();
      });

      // Touch/swipe support
      let touchStartX = 0;
      const carousel = document.getElementById('modalCarousel');
      carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      carousel.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            this.carouselIndex = (this.carouselIndex + 1) % this.carouselImages.length;
          } else {
            this.carouselIndex = (this.carouselIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
          }
          this._updateCarousel();
        }
      }, { passive: true });
    },

    _setupFocusTrap(modal) {
      this._focusTrapHandler = (e) => {
        if (e.key !== 'Tab') return;
        const focusable = modal.querySelectorAll(
          'button:not([disabled]), [href], input:not([type="hidden"]):not([tabindex="-1"]), textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener('keydown', this._focusTrapHandler);
    },

    _removeFocusTrap() {
      if (this._focusTrapHandler) {
        document.removeEventListener('keydown', this._focusTrapHandler);
        this._focusTrapHandler = null;
      }
    }
  };

  /* ===========================================================
     MAP MANAGER
     =========================================================== */
  const MapManager = {
    map: null,
    markers: [],

    init() {
      if (typeof L === 'undefined') return;

      this.map = L.map('mapContainer').setView([36.73, -4.18], 10);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(this.map);

      window.PROPERTIES.forEach(prop => {
        const marker = L.marker(prop.coordinates).addTo(this.map);

        const popupContent = document.createElement('div');
        popupContent.innerHTML = `
          <strong>${prop.name}</strong><br>
          <span>${prop.location[LangManager.current]}</span><br>
          <button class="map-popup-btn" style="
            margin-top: 8px;
            padding: 6px 14px;
            background-color: #134388;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.85rem;
            font-weight: 600;
          ">${LangManager.t('properties.viewDetails')}</button>
        `;

        popupContent.querySelector('button').addEventListener('click', () => {
          this.map.closePopup();
          PropertyManager.openModal(prop);
        });

        marker.bindPopup(popupContent);
        this.markers.push({ marker, prop });
      });

      // Fix map rendering when section becomes visible
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.map.invalidateSize();
          }
        });
      }, { threshold: 0.1 });

      const mapSection = document.getElementById('map');
      if (mapSection) observer.observe(mapSection);
    }
  };

  /* ===========================================================
     NAV MANAGER
     =========================================================== */
  const NavManager = {
    init() {
      this._bindHamburger();
      this._bindScroll();
      this._bindSmoothScroll();
    },

    _bindHamburger() {
      const hamburger = document.getElementById('hamburger');
      const navLinks = document.getElementById('navLinks');

      hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('navbar__links--open');
        hamburger.classList.toggle('navbar__hamburger--open', open);
        hamburger.setAttribute('aria-expanded', open);
      });

      // Close menu when clicking a link
      navLinks.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('navbar__links--open');
          hamburger.classList.remove('navbar__hamburger--open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    },

    _bindScroll() {
      const navbar = document.getElementById('navbar');
      let ticking = false;

      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
            this._updateActiveLink();
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    },

    _updateActiveLink() {
      const sections = ['properties', 'map', 'about', 'contact'];
      const scrollPos = window.scrollY + 100;

      let activeId = '';
      sections.forEach(id => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollPos) {
          activeId = id;
        }
      });

      document.querySelectorAll('.navbar__link').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('navbar__link--active', href === '#' + activeId);
      });
    },

    _bindSmoothScroll() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const targetId = anchor.getAttribute('href');
          if (targetId === '#') return;
          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
    }
  };

  /* ===========================================================
     FORM MANAGER
     =========================================================== */
  const FormManager = {
    init() {
      this._bindForm('contactForm', 'contactFeedback');
      this._bindForm('modalForm', 'modalFeedback');
    },

    _bindForm(formId, feedbackId) {
      const form = document.getElementById(formId);
      const feedback = document.getElementById(feedbackId);
      if (!form || !feedback) return;

      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = LangManager.t('contact.sending');
        feedback.className = 'form-feedback';
        feedback.textContent = '';

        try {
          const formData = new FormData(form);
          const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          });

          if (response.ok) {
            feedback.className = 'form-feedback form-feedback--success';
            feedback.textContent = LangManager.t('contact.success');
            form.reset();
          } else {
            throw new Error('Form submission failed');
          }
        } catch (err) {
          feedback.className = 'form-feedback form-feedback--error';
          feedback.textContent = LangManager.t('contact.error');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      });
    }
  };

  /* ===========================================================
     INIT
     =========================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    LangManager.init();
    PropertyManager.init();
    NavManager.init();
    MapManager.init();
    FormManager.init();
    ScrollRevealManager.init();
  });

})();
