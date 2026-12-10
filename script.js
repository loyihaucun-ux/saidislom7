/* ==========================================================================
   AURELIA PALACE — INTERACTIVE HOSPITALITY EXPERIENCE (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STRUCTURED HOTEL DATA
     ------------------------------------------------------------------------ */
  const roomsData = [
    {
      id: 'deluxe',
      name: 'Deluxe Room',
      price: 650,
      size: '58 m² / 625 sq ft',
      guests: 'Up to 2 Adults, 1 Child',
      bed: 'Super King Canopy Bed',
      view: 'Botanical Courtyard & Partial Sea View',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      shortDesc: 'Sun-drenched sanctuary featuring hand-loomed silk wallcoverings, limestone soaking tub, and private Juliet balcony.',
      amenities: ['Private Balcony', 'Carrara Marble Bath', '24/7 Butler Call', 'Espresso Bar'],
      fullFeatures: [
        'Bespoke Italian velvet furnishings & acoustic triple glazing',
        'Deep freestanding limestone bathtub with Acqua di Parma amenities',
        'Smart room automation for lighting, drapery, and climate',
        'Complimentary artisanal welcome pastry & vintage tea service',
        'High-speed fiber Wi-Fi & 65-inch concealed Bang & Olufsen OLED TV'
      ]
    },
    {
      id: 'executive',
      name: 'Executive Suite',
      price: 1150,
      size: '95 m² / 1,022 sq ft',
      guests: 'Up to 3 Adults, 1 Child',
      bed: 'Emperor Bed + Separate Salon',
      view: 'Panoramic Riviera Horizon',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      shortDesc: 'Expansive corner suite with separate living salon, walk-in dressing gallery, and sunset dining terrace.',
      amenities: ['Panoramic Sea View', 'Private Salon', 'Walk-In Wardrobe', 'Chauffeur Credit'],
      fullFeatures: [
        'Separate entertaining salon with curated library and cocktail bar',
        'Private furnished sea-facing terrace for sunset dining',
        'Dedicated Les Clefs d’Or butler unpacking and pressing service',
        'Complimentary access to Aurelia Thermal Hydrotherapy Suites',
        'Priority dinner seating at L’Orangerie Michelin Restaurant'
      ]
    },
    {
      id: 'presidential',
      name: 'Presidential Suite',
      price: 2400,
      size: '210 m² / 2,260 sq ft',
      guests: 'Up to 4 Adults, 2 Children',
      bed: 'Two Master Bedrooms + Study',
      view: '270° Uninterrupted Oceanfront',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      shortDesc: 'Palatial residence boasting a private baby grand piano, formal dining room for eight, and private spa treatment suite.',
      amenities: ['Private Spa Room', 'Grand Piano', 'Dining for 8', 'Rolls-Royce Transfer'],
      fullFeatures: [
        'Two palatial master bedrooms with dual marble bathrooms & steam hammam',
        'Formal dining salon with private chef pantry and wine humidor',
        'Round-trip Rolls-Royce Ghost airport or heliport transfers included',
        'Dedicated 24-hour personal butler and private security foyer',
        'Complimentary private beachfront cabana throughout your stay'
      ]
    },
    {
      id: 'royal',
      name: 'Royal Penthouse Suite',
      price: 4800,
      size: '420 m² / 4,520 sq ft',
      guests: 'Up to 6 Adults, 2 Children',
      bed: 'Three Royal Suites + Rooftop',
      view: '360° Sovereign Coastline & Marina',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      shortDesc: 'Crowning the top floor with a private rooftop infinity plunge pool, landscaped sky garden, and private elevator.',
      amenities: ['Rooftop Infinity Pool', 'Private Elevator', 'Sky Garden', 'Private Chef'],
      fullFeatures: [
        'Private heated rooftop infinity pool and cantilevered sunset terrace',
        'Keyed biometric elevator access directly into the marble rotunda',
        'In-residence private chef & sommelier on call 24 hours a day',
        'Private cinema screening room and Technogym wellness studio',
        'Complimentary half-day private Riva yacht excursion along the coast'
      ]
    }
  ];

  const galleryData = [
    {
      category: 'exterior',
      title: 'Palace Twilight Facade',
      label: 'Exterior & Architecture',
      span: 'wide',
      src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
    },
    {
      category: 'pool',
      title: 'Horizon Infinity Pool',
      label: 'Infinity Pool',
      span: 'tall',
      src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
    },
    {
      category: 'rooms',
      title: 'Royal Penthouse Master Salon',
      label: 'Luxury Suites',
      span: '',
      src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
    },
    {
      category: 'dining',
      title: 'L’Orangerie Candlelit Terrace',
      label: 'Fine Dining',
      span: '',
      src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80'
    },
    {
      category: 'pool',
      title: 'Aurelia Thermal Sanctuary Spa',
      label: 'Wellness & Spa',
      span: '',
      src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80'
    },
    {
      category: 'dining',
      title: 'Grand Marble Rotunda Lobby',
      label: 'Palace Lobby',
      span: 'wide',
      src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
    },
    {
      category: 'exterior',
      title: 'Private Riviera Cove & Cabanas',
      label: 'Hotel Views',
      span: '',
      src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80'
    }
  ];

  const offersData = [
    {
      id: 'weekend-escape',
      badge: 'WEEKEND PRIVILEGE',
      title: 'Weekend Luxury Escape',
      price: 'From $1,790 / 2 Nights',
      roomId: 'executive',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
      summary: 'Two nights in an Executive Sea-View Suite with daily champagne breakfast and late 4:00 PM check-out.',
      includes: [
        '2 nights accommodation in an Executive Suite',
        'Daily gourmet breakfast served in-suite or at L’Orangerie',
        '60-minute couples signature aromatherapy massage',
        'Guaranteed late departure until 4:00 PM'
      ]
    },
    {
      id: 'romantic-getaway',
      badge: 'FOR TWO',
      title: 'Romantic Getaway',
      price: 'From $2,450 / 2 Nights',
      roomId: 'executive',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
      summary: 'Candlelit private beach pavilion dinner, vintage cuvée on arrival, and rose-petal hydrotherapy ritual.',
      includes: [
        'Private 5-course candlelit dinner on the secluded beach cove',
        'Chilled Dom Pérignon vintage & artisanal truffles upon arrival',
        'Private evening hammam & rose-quartz spa suite access',
        'Sunrise yacht cruise along the Riviera coastline'
      ]
    },
    {
      id: 'family-holiday',
      badge: 'FAMILY SANCTUARY',
      title: 'Family Holiday Package',
      price: 'From $2,950 / 3 Nights',
      roomId: 'presidential',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
      summary: 'Interconnecting suites, young explorers marine academy, and complimentary dining for children under 12.',
      includes: [
        '50% savings on second interconnecting Deluxe Room',
        'Complimentary children’s menus across all palace restaurants',
        'Guided marine biology snorkeling & pastry-making masterclass',
        'Private family cabana at the heated Infinity Pool'
      ]
    },
    {
      id: 'vip-presidential',
      badge: 'SOVEREIGN TIER',
      title: 'VIP Presidential Experience',
      price: 'From $6,900 / 2 Nights',
      roomId: 'royal',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80',
      summary: 'Helicopter arrival, Royal Penthouse residency, dedicated private chef, and bespoke bespoke shopping access.',
      includes: [
        'Private helicopter transfer from international terminal to palace helipad',
        '2 nights in the 420 m² Royal Penthouse with rooftop pool',
        'Private 7-course tasting dinner prepared in-suite by Chef Laurent Vance',
        '24/7 Rolls-Royce Ghost with dedicated chauffeur on standby'
      ]
    }
  ];

  const testimonialsData = [
    {
      name: 'Victoria & Julian Mercer',
      role: 'London, United Kingdom',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      quote: '“From the moment our Rolls-Royce glided through the cypress gates, every detail felt orchestrated with quiet perfection. The Royal Penthouse terrace at sunset is unmatched anywhere in Europe.”'
    },
    {
      name: 'Henrik Lindqvist',
      role: 'Zurich, Switzerland',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      quote: '“Aurelia Palace achieves what few five-star properties ever master: grand neoclassical beauty paired with warmth that makes you feel immediately at home. L’Orangerie is worth the journey alone.”'
    },
    {
      name: 'Amira Al-Mansoor',
      role: 'Dubai, United Arab Emirates',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      quote: '“Our family spent ten unforgettable days here. The private cove, the thermal spa rituals, and our butler’s intuitive care set a new benchmark for international luxury hospitality.”'
    }
  ];

  const translations = {
    en: {
      nav_home: 'Home',
      nav_about: 'About Us',
      nav_rooms: 'Rooms & Suites',
      nav_restaurant: 'Restaurant',
      nav_services: 'Services',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      btn_book_now: 'BOOK NOW',
      btn_book_stay: 'BOOK YOUR STAY',
      btn_explore: 'EXPLORE HOTEL',
      hero_title: 'Experience Luxury Beyond Expectations',
      hero_subtitle: 'Discover a world of elegance, comfort, and unforgettable hospitality where timeless architecture meets serene coastal horizons.'
    },
    fr: {
      nav_home: 'Accueil',
      nav_about: 'Le Palace',
      nav_rooms: 'Chambres & Suites',
      nav_restaurant: 'Gastronomie',
      nav_services: 'Services',
      nav_gallery: 'Galerie',
      nav_contact: 'Contact',
      btn_book_now: 'RÉSERVER',
      btn_book_stay: 'RÉSERVER VOTRE SÉJOUR',
      btn_explore: 'DÉCOUVRIR L’HÔTEL',
      hero_title: 'Vivez le Luxe Au-Delà de Vos Attentes',
      hero_subtitle: 'Découvrez un sanctuaire d’élégance, de sérénité et d’hospitalité inoubliable au bord de la Riviera.'
    },
    uz: {
      nav_home: 'Bosh Sahifa',
      nav_about: 'Mehmonxona Haqida',
      nav_rooms: 'Xona va Lyukslar',
      nav_restaurant: 'Restoran',
      nav_services: 'Xizmatlar',
      nav_gallery: 'Galereya',
      nav_contact: 'Aloqa',
      btn_book_now: 'BAND QILISH',
      btn_book_stay: 'XONA BAND QILISH',
      btn_explore: 'MEHMONXONANI KO‘RISH',
      hero_title: 'Kutilganidan Ham Yuksak Hashamatni His Eting',
      hero_subtitle: 'Nafislik, mutlaq qulaylik va unutilmas mehmondo‘stlik olamini kashf eting.'
    }
  };

  /* ------------------------------------------------------------------------
     2. PRELOADER & TOAST HELPER
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hidden');
    }, 450);
  });

  const toastContainer = document.getElementById('toast-container');
  function showToast(message, type = 'gold') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
    `;
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    toastContainer.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     3. HEADER, NAVIGATION, LANGUAGE & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 50);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 500);
    }

    // Active section indicator
    let currentSectionId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (scrollY >= top) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Navigation Drawer
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileOverlay = document.getElementById('mobile-drawer-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', () => toggleMobileDrawer(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', () => toggleMobileDrawer(false));
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMobileDrawer(false));
  mobileNavLinks.forEach((link) => link.addEventListener('click', () => toggleMobileDrawer(false)));

  // Language Selector
  const langSelector = document.getElementById('lang-selector');
  const langToggle = document.getElementById('lang-toggle');
  const currentLangLabel = document.getElementById('current-lang');
  const langOptions = document.querySelectorAll('.lang-option, .mobile-lang-chip');

  function setLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (currentLangLabel) currentLangLabel.textContent = lang.toUpperCase();
    langOptions.forEach((opt) => opt.classList.toggle('active', opt.dataset.lang === lang));
    if (langSelector) langSelector.classList.remove('open');
    showToast(`Language switched to ${lang.toUpperCase()}`);
  }

  if (langToggle) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langSelector.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  langOptions.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  document.addEventListener('click', (e) => {
    if (langSelector && !langSelector.contains(e.target)) {
      langSelector.classList.remove('open');
    }
  });

  /* ------------------------------------------------------------------------
     4. BOOKING ENGINE: DATE VALIDATION, PRICE CALCULATOR & DEMO CONFIRMATION
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('booking-form');
  const checkinInput = document.getElementById('checkin-date');
  const checkoutInput = document.getElementById('checkout-date');
  const categorySelect = document.getElementById('room-category');
  const roomsSelect = document.getElementById('num-rooms');
  const adultsSelect = document.getElementById('num-adults');
  const childrenSelect = document.getElementById('num-children');

  const liveNightsEl = document.getElementById('live-nights-display');
  const liveRoomEl = document.getElementById('live-room-display');
  const liveGuestsEl = document.getElementById('live-guests-display');
  const liveTotalEl = document.getElementById('live-total-price');
  const bookingResultEl = document.getElementById('booking-result');

  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function initBookingDates() {
    if (!checkinInput || !checkoutInput) return;
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const defaultOut = new Date(today);
    defaultOut.setDate(today.getDate() + 4);

    const minToday = formatDateISO(today);
    checkinInput.min = minToday;
    checkinInput.value = formatDateISO(tomorrow);

    const minOut = new Date(tomorrow);
    minOut.setDate(tomorrow.getDate() + 1);
    checkoutInput.min = formatDateISO(minOut);
    checkoutInput.value = formatDateISO(defaultOut);
  }

  function calculateBookingEstimate() {
    const inDate = new Date(checkinInput.value + 'T00:00:00');
    const outDate = new Date(checkoutInput.value + 'T00:00:00');
    const diffMs = outDate - inDate;
    const nights = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)));

    const selectedOpt = categorySelect.options[categorySelect.selectedIndex];
    const nightlyRate = Number(selectedOpt.dataset.price || 650);
    const roomCount = Number(roomsSelect.value || 1);
    const adults = Number(adultsSelect.value || 2);
    const children = Number(childrenSelect.value || 0);

    const subtotal = nightlyRate * nights * roomCount;
    const taxesAndFees = Math.round(subtotal * 0.15); // 15% luxury hospitality tax & resort service
    const total = subtotal + taxesAndFees;

    const roomObj = roomsData.find((r) => r.id === categorySelect.value) || roomsData[0];

    if (liveNightsEl) liveNightsEl.textContent = `${nights} ${nights === 1 ? 'Night' : 'Nights'}`;
    if (liveRoomEl) liveRoomEl.textContent = `${roomObj.name} (${roomCount} ${roomCount === 1 ? 'Suite' : 'Suites'})`;
    if (liveGuestsEl) {
      liveGuestsEl.textContent = `${adults} ${adults === 1 ? 'Adult' : 'Adults'}${children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'}` : ''}`;
    }
    if (liveTotalEl) liveTotalEl.textContent = `$${total.toLocaleString()}`;

    return { nights, nightlyRate, roomCount, adults, children, subtotal, taxesAndFees, total, roomObj };
  }

  function validateBookingForm() {
    let valid = true;
    const errCheckin = document.getElementById('err-checkin');
    const errCheckout = document.getElementById('err-checkout');
    errCheckin.textContent = '';
    errCheckout.textContent = '';

    const todayStr = formatDateISO(new Date());
    if (!checkinInput.value) {
      errCheckin.textContent = 'Please select a check-in date.';
      valid = false;
    } else if (checkinInput.value < todayStr) {
      errCheckin.textContent = 'Check-in cannot be in the past.';
      valid = false;
    }

    if (!checkoutInput.value) {
      errCheckout.textContent = 'Please select a check-out date.';
      valid = false;
    } else if (checkoutInput.value <= checkinInput.value) {
      errCheckout.textContent = 'Check-out must be after check-in.';
      valid = false;
    }

    return valid;
  }

  if (checkinInput && checkoutInput) {
    initBookingDates();
    calculateBookingEstimate();

    checkinInput.addEventListener('change', () => {
      if (checkinInput.value) {
        const nextDay = new Date(checkinInput.value + 'T00:00:00');
        nextDay.setDate(nextDay.getDate() + 1);
        const minOutStr = formatDateISO(nextDay);
        checkoutInput.min = minOutStr;
        if (checkoutInput.value <= checkinInput.value) {
          checkoutInput.value = minOutStr;
        }
      }
      validateBookingForm();
      calculateBookingEstimate();
    });

    [checkoutInput, categorySelect, roomsSelect, adultsSelect, childrenSelect].forEach((el) => {
      el.addEventListener('change', () => {
        validateBookingForm();
        calculateBookingEstimate();
      });
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateBookingForm()) {
        showToast('Please correct the highlighted reservation dates.', 'error');
        return;
      }

      const est = calculateBookingEstimate();
      const demoRef = `AP-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;

      bookingResultEl.hidden = false;
      bookingResultEl.innerHTML = `
        <div class="confirmation-header">
          <div>
            <span class="section-eyebrow" style="margin-bottom:4px;">DEMO RESERVATION REQUEST SUMMARY</span>
            <h3 style="font-family:var(--font-display);font-size:1.7rem;">Availability Prepared &mdash; ${est.roomObj.name}</h3>
          </div>
          <span class="confirmation-ref">REF: ${demoRef}</span>
        </div>

        <div class="confirmation-grid">
          <div class="conf-item"><span>Check-In</span><strong>${checkinInput.value} (15:00)</strong></div>
          <div class="conf-item"><span>Check-Out</span><strong>${checkoutInput.value} (12:00)</strong></div>
          <div class="conf-item"><span>Duration</span><strong>${est.nights} ${est.nights === 1 ? 'Night' : 'Nights'}</strong></div>
          <div class="conf-item"><span>Accommodation</span><strong>${est.roomCount}x ${est.roomObj.name}</strong></div>
          <div class="conf-item"><span>Guests</span><strong>${est.adults} Adults, ${est.children} Children</strong></div>
          <div class="conf-item"><span>Estimated Total</span><strong style="color:var(--color-gold-light);">$${est.total.toLocaleString()}</strong></div>
        </div>

        <div class="demo-disclaimer-box">
          <strong>Important Notice (Demo Mode):</strong> This is an interactive frontend reservation request simulation. No live payment has been charged and no real hotel room has been booked. To finalize a genuine stay, please contact our concierge desk directly.
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <button type="button" class="btn btn-gold" id="finalize-demo-btn">Submit Demo Request</button>
          <button type="button" class="btn btn-outline-light" id="close-booking-summary">Modify Dates</button>
        </div>
      `;

      document.getElementById('finalize-demo-btn').addEventListener('click', () => {
        showToast(`Demo reservation request ${demoRef} recorded for preview.`);
      });

      document.getElementById('close-booking-summary').addEventListener('click', () => {
        bookingResultEl.hidden = true;
      });

      bookingResultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ------------------------------------------------------------------------
     5. UNIVERSAL MODAL HELPER
     ------------------------------------------------------------------------ */
  const universalModal = document.getElementById('universal-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');

  function openModal(htmlContent) {
    if (!universalModal || !modalBody) return;
    modalBody.innerHTML = htmlContent;
    universalModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!universalModal) return;
    universalModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  /* ------------------------------------------------------------------------
     6. RENDER ROOMS & SUITES + INTERACTIVE DETAILS & BOOKING PREFILL
     ------------------------------------------------------------------------ */
  const roomsGrid = document.getElementById('rooms-grid');

  function selectRoomAndScrollToBooking(roomId) {
    if (categorySelect) {
      categorySelect.value = roomId;
      calculateBookingEstimate();
    }
    closeModal();
    const bookingEl = document.getElementById('booking');
    if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
    const roomObj = roomsData.find((r) => r.id === roomId);
    if (roomObj) showToast(`${roomObj.name} selected in reservation bar.`);
  }

  function openRoomModal(roomId) {
    const room = roomsData.find((r) => r.id === roomId);
    if (!room) return;
    openModal(`
      <img src="${room.image}" alt="${room.name}" class="modal-hero-img" />
      <span class="section-eyebrow">${room.size} &bull; ${room.guests}</span>
      <h3 class="modal-title" id="modal-title">${room.name}</h3>
      <p class="body-text">${room.shortDesc}</p>
      <div style="display:flex;gap:24px;flex-wrap:wrap;padding:12px 0;border-top:1px solid var(--color-border-light);border-bottom:1px solid var(--color-border-light);font-size:0.9rem;">
        <span><strong>Bedding:</strong> ${room.bed}</span>
        <span><strong>Vista:</strong> ${room.view}</span>
        <span><strong>Nightly Rate:</strong> $${room.price.toLocaleString()}</span>
      </div>
      <ul class="modal-list">
        ${room.fullFeatures.map((feat) => `<li>${feat}</li>`).join('')}
      </ul>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button type="button" class="btn btn-gold" id="modal-book-room-btn">Select Suite for Reservation</button>
        <button type="button" class="btn btn-outline-dark" id="modal-dismiss-btn">Close</button>
      </div>
    `);
    document.getElementById('modal-book-room-btn').addEventListener('click', () => selectRoomAndScrollToBooking(room.id));
    document.getElementById('modal-dismiss-btn').addEventListener('click', closeModal);
  }

  if (roomsGrid) {
    roomsGrid.innerHTML = roomsData
      .map(
        (room) => `
      <article class="room-card reveal-up" data-room-id="${room.id}">
        <div class="room-img-wrap">
          <img src="${room.image}" alt="${room.name} at Aurelia Palace" loading="lazy" />
          <div class="room-price-tag"><strong>$${room.price.toLocaleString()}</strong> / night</div>
        </div>
        <div class="room-body">
          <div class="room-meta">
            <span>${room.size}</span>
            <span>&bull;</span>
            <span>${room.guests}</span>
          </div>
          <h3 class="room-name">${room.name}</h3>
          <p class="room-desc">${room.shortDesc}</p>
          <div class="room-amenities">
            ${room.amenities.map((a) => `<span class="amenity-chip">${a}</span>`).join('')}
          </div>
          <div class="room-actions">
            <button type="button" class="btn btn-outline-dark view-room-btn" data-id="${room.id}">View Details</button>
            <button type="button" class="btn btn-gold book-room-btn" data-id="${room.id}">Book Now</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    roomsGrid.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.view-room-btn');
      const bookBtn = e.target.closest('.book-room-btn');
      if (viewBtn) openRoomModal(viewBtn.dataset.id);
      if (bookBtn) selectRoomAndScrollToBooking(bookBtn.dataset.id);
    });
  }

  // Dropdown quick room selector links
  document.querySelectorAll('[data-room-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const rId = link.getAttribute('data-room-filter');
      if (categorySelect && rId) {
        categorySelect.value = rId;
        calculateBookingEstimate();
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. ABOUT "DISCOVER MORE" & RESTAURANT MODALS (MENU & TABLE RESERVATION)
     ------------------------------------------------------------------------ */
  const discoverMoreBtn = document.getElementById('discover-more-btn');
  if (discoverMoreBtn) {
    discoverMoreBtn.addEventListener('click', () => {
      openModal(`
        <span class="section-eyebrow">HERITAGE CHRONICLE &bull; SINCE 1928</span>
        <h3 class="modal-title" id="modal-title">The Story of Aurelia Palace</h3>
        <p class="body-text">
          Commissioned in 1928 by architect Henri de Valois, Aurelia Palace was envisioned as a private coastal salon where neoclassical symmetry meets the sunlit serenity of the Riviera.
        </p>
        <p class="body-text">
          Following a meticulous three-year restoration by master artisans, the palace today houses 148 bespoke residences, a 2,500-square-meter subterranean thermal spa, private yacht moorings, and three Michelin-recognized culinary venues.
        </p>
        <ul class="modal-list">
          <li>100% renewable solar &amp; marine thermal energy microgrid</li>
          <li>Curated collection of 320 original 20th-century European artworks</li>
          <li>Forbes Five-Star &amp; Three Michelin Key distinction</li>
          <li>Private botanical citrus &amp; olive groves spanning 14 acres</li>
        </ul>
        <button type="button" class="btn btn-gold" id="story-close-btn">Return to Palace</button>
      `);
      document.getElementById('story-close-btn').addEventListener('click', closeModal);
    });
  }

  const viewMenuBtn = document.getElementById('view-menu-btn');
  if (viewMenuBtn) {
    viewMenuBtn.addEventListener('click', () => {
      openModal(`
        <span class="section-eyebrow">L’ORANGERIE &bull; EXECUTIVE CHEF LAURENT VANCE</span>
        <h3 class="modal-title" id="modal-title">Seasonal Degustation Menu</h3>
        <div class="menu-category-block">
          <h4>Premiers &amp; Raw Bar</h4>
          <div class="menu-dish-row"><span>Imperial Oscietra Caviar, Warm Buckwheat Blinis, Crème Fraîche</span><strong>$145</strong></div>
          <div class="menu-dish-row"><span>Hand-Dived Brittany Scallop Carpaccio, Yuzu Kosho, White Truffle</span><strong>$68</strong></div>
        </div>
        <div class="menu-category-block">
          <h4>Plats Principaux</h4>
          <div class="menu-dish-row"><span>Blue Lobster &amp; Saffron Velouté, Charred Baby Fennel</span><strong>$128</strong></div>
          <div class="menu-dish-row"><span>A5 Miyazaki Wagyu Tenderloin, Black Périgord Jus, Pomme Anna</span><strong>$165</strong></div>
          <div class="menu-dish-row"><span>Wild Mediterranean Sea Bass, Champagne Beurre Blanc, Sea Asparagus</span><strong>$96</strong></div>
        </div>
        <div class="menu-category-block">
          <h4>Haute Pâtisserie</h4>
          <div class="menu-dish-row"><span>24-Karat Valrhona Guanaja Soufflé, Tahitian Vanilla Bean Gelato</span><strong>$38</strong></div>
        </div>
        <button type="button" class="btn btn-gold" id="menu-reserve-btn">Reserve a Table</button>
      `);
      document.getElementById('menu-reserve-btn').addEventListener('click', openTableReservationModal);
    });
  }

  function openTableReservationModal() {
    openModal(`
      <span class="section-eyebrow">L’ORANGERIE DINING RESERVATION (DEMO)</span>
      <h3 class="modal-title" id="modal-title">Reserve Your Table</h3>
      <p class="body-text">Request evening seating at L’Orangerie. Note: This is a frontend demo reservation request.</p>
      <form id="table-res-form" style="display:flex;flex-direction:column;gap:14px;">
        <div class="form-group">
          <label for="table-guest-name">Guest Name *</label>
          <input type="text" id="table-guest-name" required placeholder="Full Name" />
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label for="table-date">Date *</label>
            <input type="date" id="table-date" required value="${formatDateISO(new Date())}" min="${formatDateISO(new Date())}" />
          </div>
          <div class="form-group">
            <label for="table-time">Seating Time *</label>
            <select id="table-time">
              <option>19:30 &mdash; Sunset Terrace</option>
              <option>20:30 &mdash; Main Glass Salon</option>
              <option>21:30 &mdash; Chef’s Tasting Table</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="table-guests">Party Size</label>
          <select id="table-guests">
            <option>2 Guests</option>
            <option>4 Guests</option>
            <option>6 Guests</option>
            <option>8 Guests (Private Salon)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-gold">Confirm Demo Table Request</button>
      </form>
    `);

    document.getElementById('table-res-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = document.getElementById('table-guest-name').value.trim();
      if (!guestName) {
        showToast('Please enter a guest name for your table request.', 'error');
        return;
      }
      closeModal();
      showToast(`Demo table request logged for ${guestName} at L’Orangerie.`);
    });
  }

  const reserveTableBtn = document.getElementById('reserve-table-btn');
  if (reserveTableBtn) reserveTableBtn.addEventListener('click', openTableReservationModal);

  /* ------------------------------------------------------------------------
     8. GALLERY FILTERING & KEYBOARD-ACCESSIBLE LIGHTBOX
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let activeGalleryItems = [...galleryData];
  let currentLightboxIndex = 0;

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    activeGalleryItems = filter === 'all' ? [...galleryData] : galleryData.filter((item) => item.category === filter);

    galleryGrid.innerHTML = activeGalleryItems
      .map(
        (item, index) => `
      <figure class="gallery-item ${filter === 'all' ? item.span : ''}" tabindex="0" data-index="${index}" role="button" aria-label="Open ${item.title} in lightbox">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <figcaption class="gallery-caption-overlay">
          <span class="gallery-cat">${item.label}</span>
          <strong class="gallery-title">${item.title}</strong>
        </figcaption>
      </figure>
    `
      )
      .join('');
  }

  function openLightbox(index) {
    if (!lightbox || !activeGalleryItems.length) return;
    currentLightboxIndex = (index + activeGalleryItems.length) % activeGalleryItems.length;
    const item = activeGalleryItems[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = `${item.title} — ${item.label}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  if (galleryGrid) {
    renderGallery('all');

    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.gallery-item');
      if (card) openLightbox(Number(card.dataset.index));
    });

    galleryGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.gallery-item');
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.index));
        }
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(currentLightboxIndex + 1));

  // Global keyboard shortcuts for modals & lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (universalModal && !universalModal.hidden) closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) toggleMobileDrawer(false);
    }
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     9. SPECIAL OFFERS RENDERING & DETAILS MODAL
     ------------------------------------------------------------------------ */
  const offersGrid = document.getElementById('offers-grid');
  if (offersGrid) {
    offersGrid.innerHTML = offersData
      .map(
        (offer) => `
      <article class="offer-card reveal-up">
        <div class="offer-img">
          <img src="${offer.image}" alt="${offer.title}" loading="lazy" />
          <span class="offer-badge">${offer.badge}</span>
        </div>
        <div class="offer-body">
          <h3>${offer.title}</h3>
          <p>${offer.summary}</p>
          <div class="offer-footer">
            <span class="offer-price">${offer.price}</span>
            <button type="button" class="btn btn-outline-dark btn-sm offer-details-btn" data-id="${offer.id}">Details</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    offersGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.offer-details-btn');
      if (!btn) return;
      const offer = offersData.find((o) => o.id === btn.dataset.id);
      if (!offer) return;

      openModal(`
        <img src="${offer.image}" alt="${offer.title}" class="modal-hero-img" />
        <span class="section-eyebrow">${offer.badge} &bull; ${offer.price}</span>
        <h3 class="modal-title" id="modal-title">${offer.title}</h3>
        <p class="body-text">${offer.summary}</p>
        <ul class="modal-list">
          ${offer.includes.map((inc) => `<li>${inc}</li>`).join('')}
        </ul>
        <button type="button" class="btn btn-gold" id="apply-offer-btn">Apply Package to Reservation</button>
      `);

      document.getElementById('apply-offer-btn').addEventListener('click', () => {
        selectRoomAndScrollToBooking(offer.roomId);
        showToast(`"${offer.title}" privilege selected.`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. TESTIMONIALS CAROUSEL (AUTO-SLIDE + PAUSE ON HOVER)
     ------------------------------------------------------------------------ */
  const testimonialSlider = document.getElementById('testimonial-slider');
  const testimonialTrack = document.getElementById('testimonial-track');
  const testimonialDots = document.getElementById('testimonial-dots');
  let activeSlide = 0;
  let sliderInterval = null;

  function goToSlide(index) {
    if (!testimonialTrack || !testimonialDots) return;
    activeSlide = (index + testimonialsData.length) % testimonialsData.length;
    testimonialTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    testimonialDots.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === activeSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    sliderInterval = setInterval(() => goToSlide(activeSlide + 1), 5500);
  }

  function stopAutoSlide() {
    if (sliderInterval) clearInterval(sliderInterval);
  }

  if (testimonialTrack && testimonialDots) {
    testimonialTrack.innerHTML = testimonialsData
      .map(
        (t) => `
      <div class="testimonial-slide">
        <div class="testimonial-stars" aria-label="${t.rating} out of 5 stars">${'&#9733;'.repeat(t.rating)}</div>
        <blockquote class="testimonial-quote">${t.quote}</blockquote>
        <div class="testimonial-author">
          <img src="${t.avatar}" alt="${t.name}" loading="lazy" />
          <div>
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    testimonialDots.innerHTML = testimonialsData
      .map((_, i) => `<button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" aria-label="Go to review ${i + 1}" data-slide="${i}"></button>`)
      .join('');

    testimonialDots.addEventListener('click', (e) => {
      const dot = e.target.closest('.slider-dot');
      if (dot) goToSlide(Number(dot.dataset.slide));
    });

    document.getElementById('prev-testimonial')?.addEventListener('click', () => goToSlide(activeSlide - 1));
    document.getElementById('next-testimonial')?.addEventListener('click', () => goToSlide(activeSlide + 1));

    testimonialSlider?.addEventListener('mouseenter', stopAutoSlide);
    testimonialSlider?.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  /* ------------------------------------------------------------------------
     11. CONTACT FORM, NEWSLETTER & SOCIAL/MAP INTERACTIONS
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      const errs = {
        name: document.getElementById('err-contact-name'),
        email: document.getElementById('err-contact-email'),
        phone: document.getElementById('err-contact-phone'),
        subject: document.getElementById('err-contact-subject'),
        message: document.getElementById('err-contact-message')
      };

      Object.values(errs).forEach((el) => (el.textContent = ''));
      let isValid = true;

      if (name.length < 2) {
        errs.name.textContent = 'Please enter your full name.';
        isValid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errs.email.textContent = 'Please enter a valid email address.';
        isValid = false;
      }
      if (phone.length < 6) {
        errs.phone.textContent = 'Please enter a valid contact phone number.';
        isValid = false;
      }
      if (!subject) {
        errs.subject.textContent = 'Please choose an inquiry subject.';
        isValid = false;
      }
      if (message.length < 10) {
        errs.message.textContent = 'Please write a message of at least 10 characters.';
        isValid = false;
      }

      if (!isValid) {
        showToast('Please review the required fields in the contact form.', 'error');
        return;
      }

      contactFeedback.hidden = false;
      contactFeedback.innerHTML = `
        <strong>Demo Submission Received &mdash; Thank you, ${name}.</strong><br/>
        Subject: <em>${subject}</em>. Please note this is a frontend demonstration form; no email has been transmitted to an external server.
      `;
      contactForm.reset();
      showToast('Demo concierge message validated and logged.');
    });
  }

  // Newsletter Validation
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const errEl = document.getElementById('err-newsletter');
      const val = emailInput.value.trim();
      errEl.textContent = '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errEl.textContent = 'Please enter a valid email address.';
        return;
      }

      emailInput.value = '';
      showToast('Thank you for joining the Aurelia Palace Private Gazette (Demo).');
    });
  }

  // Map Directions & Social Links Feedback
  document.getElementById('map-directions-btn')?.addEventListener('click', () => {
    openModal(`
      <span class="section-eyebrow">ARRIVAL COORDINATES</span>
      <h3 class="modal-title" id="modal-title">Aurelia Palace Waterfront Estate</h3>
      <p class="body-text">18 Promenade des Palmiers, 1204 Geneva / Côte d’Azur Riviera</p>
      <ul class="modal-list">
        <li>GPS Coordinates: 46.2044° N, 6.1432° E</li>
        <li>International Airport: 22 minutes via Rolls-Royce Ghost</li>
        <li>Private Helipad: ICAO Helistop LSGG-AP (6 mins flight)</li>
        <li>Private Marina Berth: Max draft 4.8m, up to 65m LOA</li>
      </ul>
      <button type="button" class="btn btn-gold" id="close-map-modal">Close</button>
    `);
    document.getElementById('close-map-modal').addEventListener('click', closeModal);
  });

  document.querySelectorAll('[data-social]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Opening Aurelia Palace official ${el.dataset.social} showcase.`);
    });
  });

  /* ------------------------------------------------------------------------
     12. SCROLL REVEAL & ANIMATED STATISTICS COUNTERS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Animated Counters
  const statsGrid = document.getElementById('stats-counter-grid');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    document.querySelectorAll('.stat-number').forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1600;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * easeOut);
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    });
  }

  if (statsGrid) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          counterObserver.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    counterObserver.observe(statsGrid);
  }
});
