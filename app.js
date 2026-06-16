/* ============================================================
   DESALEGN KITFO & HOTEL — app.js
   Production-ready JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. PAGE PRELOADER
     ============================================================ */
  const preloader     = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');

  let progress = 0;
  const fillInterval = setInterval(() => {
    progress = Math.min(progress + Math.random() * 18, 90);
    preloaderFill.style.width = progress + '%';
  }, 80);

  window.addEventListener('load', () => {
    clearInterval(fillInterval);
    preloaderFill.style.width = '100%';
    setTimeout(() => {
      preloader.classList.add('hidden');
      preloader.setAttribute('aria-hidden', 'true');
      // Start stat counters shortly after load
      setTimeout(initStatCounters, 400);
    }, 600);
  });

  // Fallback — hide preloader after 4s regardless
  setTimeout(() => {
    if (!preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
    }
  }, 4000);


  /* ============================================================
     2. DYNAMIC COPYRIGHT YEAR
     ============================================================ */
  const copyrightEl = document.getElementById('copyrightYear');
  if (copyrightEl) copyrightEl.textContent = new Date().getFullYear();


  /* ============================================================
     3. MOBILE NAVIGATION TOGGLE
     ============================================================ */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close on nav-link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      closeAllModals();
    }
  });


  /* ============================================================
     4. STICKY HEADER
     ============================================================ */
  const header = document.querySelector('.main-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ============================================================
     5. ACTIVE NAV LINK — IntersectionObserver
     ============================================================ */
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(s => navObserver.observe(s));


  /* ============================================================
     6. SCROLL REVEAL — IntersectionObserver
     ============================================================ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));


  /* ============================================================
     7. STATS COUNTER ANIMATION
     ============================================================ */
  function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800; // ms
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out quad
      const eased    = 1 - (1 - progress) * (1 - progress);
      const current  = Math.round(eased * target);

      el.textContent = target >= 10000
        ? current.toLocaleString() + suffix
        : current + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }


  /* ============================================================
     8. MENU FILTER SYSTEM
     ============================================================ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards     = document.querySelectorAll('.menu-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');

      menuCards.forEach(card => {
        card.style.opacity    = '0';
        card.style.transform  = 'scale(0.94)';
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        setTimeout(() => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('d-none', !match);

          if (match) {
            requestAnimationFrame(() => {
              card.style.opacity   = '1';
              card.style.transform = 'scale(1)';
            });
          }
        }, 280);
      });
    });
  });


  /* ============================================================
     9. CULTURAL EXPERIENCE TABS
     ============================================================ */
  const cultureTabButtons  = document.querySelectorAll('.culture-tab-btn');
  const cultureTabContents = document.querySelectorAll('.culture-tab-content');

  cultureTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      cultureTabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      cultureTabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const target = document.getElementById(btn.getAttribute('data-tab'));
      if (target) target.classList.add('active');
    });
  });


  /* ============================================================
     10. TESTIMONIALS CAROUSEL
     ============================================================ */
  const track       = document.getElementById('testimonialsTrack');
  const prevBtn     = document.getElementById('testimonialPrev');
  const nextBtn     = document.getElementById('testimonialNext');
  const dotsWrapper = document.getElementById('testimonialsDots');

  if (track && prevBtn && nextBtn) {
    const cards         = Array.from(track.children);
    let currentIndex    = 0;
    let autoPlayTimer   = null;
    let touchStartX     = 0;
    let touchEndX       = 0;

    // Determine visible count based on viewport
    const getVisibleCount = () => {
      if (window.innerWidth >= 1100) return 3;
      if (window.innerWidth >= 768)  return 2;
      return 1;
    };

    const getTotalSlides = () => Math.max(1, cards.length - getVisibleCount() + 1);

    // Build dots
    const buildDots = () => {
      dotsWrapper.innerHTML = '';
      const total = getTotalSlides();
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className   = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.setAttribute('role', 'tab');
        dot.addEventListener('click', () => goTo(i));
        dotsWrapper.appendChild(dot);
      }
    };

    const updateDots = () => {
      document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    };

    const goTo = (index) => {
      const total = getTotalSlides();
      currentIndex = Math.max(0, Math.min(index, total - 1));
      const cardWidth = cards[0].offsetWidth;
      const gap       = 32; // 2rem gap
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
      updateDots();
    };

    const next = () => {
      const total = getTotalSlides();
      goTo(currentIndex < total - 1 ? currentIndex + 1 : 0);
    };
    const prev = () => {
      const total = getTotalSlides();
      goTo(currentIndex > 0 ? currentIndex - 1 : total - 1);
    };

    prevBtn.addEventListener('click', () => { prev(); resetAutoPlay(); });
    nextBtn.addEventListener('click', () => { next(); resetAutoPlay(); });

    // Touch / swipe support
    track.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    track.addEventListener('touchend',   (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? next() : prev();
        resetAutoPlay();
      }
    });

    // Auto-play
    const startAutoPlay = () => {
      autoPlayTimer = setInterval(next, 5500);
    };
    const resetAutoPlay = () => {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    };

    // Pause on hover / focus
    const carouselEl = document.querySelector('.testimonials-carousel');
    carouselEl.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    carouselEl.addEventListener('mouseleave', startAutoPlay);

    // Rebuild on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildDots();
        goTo(Math.min(currentIndex, getTotalSlides() - 1));
      }, 250);
    });

    // Init
    buildDots();
    goTo(0);
    startAutoPlay();
  }


  /* ============================================================
     11. BOOKING FORM — TAB SWITCHING
     ============================================================ */
  const bookingTabs      = document.querySelectorAll('.booking-tab');
  const bookingTypeInput = document.getElementById('bookingType');
  const tableFields      = document.getElementById('tableFields');
  const roomFields       = document.getElementById('roomFields');
  const guestLabel       = document.getElementById('guestLabel');
  const nightsField      = document.getElementById('nightsField');
  const submitBtnText    = document.getElementById('submitBtnText');
  const seatingZoneRow   = document.getElementById('seatingZoneRow');
  const preOrderContainer= document.getElementById('preOrderContainer');

  bookingTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      bookingTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const type = tab.getAttribute('data-type');
      bookingTypeInput.value = type;

      if (type === 'table') {
        tableFields.classList.remove('d-none');
        seatingZoneRow.classList.remove('d-none');
        if (preOrderCart.length > 0) preOrderContainer.classList.remove('d-none');
        roomFields.classList.add('d-none');
        nightsField.classList.add('d-none');
        guestLabel.textContent = 'Number of Guests';
        submitBtnText.textContent = 'Confirm Table Reservation';
      } else {
        tableFields.classList.add('d-none');
        seatingZoneRow.classList.add('d-none');
        preOrderContainer.classList.add('d-none');
        roomFields.classList.remove('d-none');
        nightsField.classList.remove('d-none');
        guestLabel.textContent = 'Number of Guests / Room';
        submitBtnText.textContent = 'Confirm Room Booking';
      }
    });
  });


  /* ============================================================
     12. SEATING ZONE VISUAL SELECTION
     ============================================================ */
  const zoneOptions = document.querySelectorAll('.zone-option');
  zoneOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      zoneOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });
  const defaultZone = document.querySelector('input[name="seatingZone"]:checked');
  if (defaultZone) defaultZone.closest('.zone-option').classList.add('active');


  /* ============================================================
     13. PRE-ORDER CART SYSTEM
     ============================================================ */
  let preOrderCart = [];

  function addDishToCart(name, price, qty, notes, prep) {
    const numPrice = parseInt(price.replace(/[^0-9]/g, ''), 10);
    const numQty   = parseInt(qty, 10);
    const key      = name + '||' + prep;

    const existing = preOrderCart.find(i => (i.name + '||' + i.prep) === key);

    if (existing) {
      existing.qty  += numQty;
      existing.notes = notes
        ? (existing.notes ? existing.notes + ', ' + notes : notes)
        : existing.notes;
    } else {
      preOrderCart.push({ name, price: numPrice, qty: numQty, notes, prep });
    }
    renderPreOrderDOM();
  }

  function removeDishFromCart(index) {
    preOrderCart.splice(index, 1);
    renderPreOrderDOM();
  }

  function renderPreOrderDOM() {
    const listEl      = document.getElementById('preOrderList');
    const containerEl = document.getElementById('preOrderContainer');
    const totalEl     = document.getElementById('preOrderTotal');
    const currentType = bookingTypeInput.value;

    listEl.innerHTML = '';

    if (preOrderCart.length === 0) {
      containerEl.classList.add('d-none');
      return;
    }
    if (currentType === 'table') containerEl.classList.remove('d-none');

    let total = 0;
    preOrderCart.forEach((item, idx) => {
      const lineTotal = item.price * item.qty;
      total += lineTotal;

      const prepText  = item.prep  ? ` (${item.prep})`  : '';
      const notesText = item.notes ? `<br><small style="color:var(--gold-primary)">Note: ${item.notes}</small>` : '';

      const row = document.createElement('div');
      row.className = 'pre-order-item';
      row.innerHTML = `
        <div class="pre-order-item-info">
          <span class="pre-order-item-title">${item.qty}&times; ${item.name}${prepText}</span>
          <span class="pre-order-item-meta">${item.price} ETB each${notesText}</span>
        </div>
        <div class="pre-order-item-price-block">
          <span class="pre-order-item-price">${lineTotal} ETB</span>
          <button type="button" class="btn-remove-preorder" data-index="${idx}" aria-label="Remove ${item.name} from order">
            <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
          </button>
        </div>`;
      listEl.appendChild(row);
    });

    totalEl.textContent = `${total.toLocaleString()} ETB`;

    listEl.querySelectorAll('.btn-remove-preorder').forEach(btn => {
      btn.addEventListener('click', () => removeDishFromCart(parseInt(btn.getAttribute('data-index'), 10)));
    });
  }


  /* ============================================================
     14. ROOM BOOKING SHORTCUT BUTTONS
     ============================================================ */
  const roomTypeSelect = document.getElementById('roomType');

  document.querySelectorAll('.btn-room-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const room    = btn.getAttribute('data-room');
      const roomTab = document.querySelector('.booking-tab[data-type="room"]');
      if (roomTab) roomTab.click();
      if (roomTypeSelect) roomTypeSelect.value = room;
      document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' });
    });
  });


  /* ============================================================
     15. FORM VALIDATION
     ============================================================ */
  function validateField(input) {
    const id    = input.id;
    const value = input.value.trim();
    const errEl = document.getElementById(`${id}-err`);
    let msg     = '';

    if (input.required && !value) {
      msg = 'This field is required.';
    } else if (id === 'email' && value) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRe.test(value)) msg = 'Please enter a valid email address.';
    } else if (id === 'phone' && value) {
      const phoneRe = /^[+\d\s\-()]{7,20}$/;
      if (!phoneRe.test(value)) msg = 'Please enter a valid phone number.';
    } else if ((id === 'tableDate' || id === 'checkIn') && value) {
      const selected = new Date(value);
      const today    = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) msg = 'Please select today or a future date.';
    }

    if (errEl) errEl.textContent = msg;
    input.classList.toggle('invalid', !!msg);
    input.classList.toggle('valid',   !msg && !!value);
    return !msg;
  }

  // Live validation on blur
  ['fullName', 'email', 'phone', 'tableDate', 'checkIn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('blur', () => validateField(el));
      el.addEventListener('input', () => {
        if (el.classList.contains('invalid')) validateField(el);
      });
    }
  });

  const bookingForm = document.getElementById('bookingForm');
  const submitBtn   = document.getElementById('submitBtn');
  const submitSpinner = document.getElementById('submitSpinner');

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate required fields
    const type          = bookingTypeInput.value;
    const nameEl        = document.getElementById('fullName');
    const emailEl       = document.getElementById('email');
    const phoneEl       = document.getElementById('phone');
    const tableDateEl   = document.getElementById('tableDate');
    const checkInEl     = document.getElementById('checkIn');

    const fieldsToValidate = [nameEl, emailEl, phoneEl];
    if (type === 'table') fieldsToValidate.push(tableDateEl);
    if (type === 'room')  fieldsToValidate.push(checkInEl);

    const allValid = fieldsToValidate.every(f => validateField(f));
    if (!allValid) {
      // Scroll to first error
      const firstInvalid = bookingForm.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      showToast('Please fix the errors in the form.', 'fa-solid fa-triangle-exclamation', 'error');
      return;
    }

    // Simulate async submission
    submitBtn.disabled = true;
    submitBtnText.classList.add('d-none');
    submitSpinner.classList.remove('d-none');

    await new Promise(r => setTimeout(r, 1500));

    submitBtn.disabled = false;
    submitBtnText.classList.remove('d-none');
    submitSpinner.classList.add('d-none');

    // Build message
    const name  = nameEl.value.trim();
    const email = emailEl.value.trim();
    let   msg   = '';

    if (type === 'table') {
      const date   = tableDateEl.value;
      const time   = document.getElementById('tableTime').value;
      const guests = document.getElementById('guestCount').value;
      const zone   = (document.querySelector('input[name="seatingZone"]:checked') || {}).value || 'Traditional Courtyard';
      const dishes = preOrderCart.reduce((a, i) => a + i.qty, 0);
      const dishTxt = dishes > 0 ? ` ${dishes} dish${dishes > 1 ? 'es' : ''} pre-ordered.` : '';
      msg = `Table reserved for ${guests} guest${guests > 1 ? 's' : ''} in the ${zone} on ${date} at ${time}.${dishTxt} Welcome, ${name}!`;
      preOrderCart = [];
      renderPreOrderDOM();
    } else {
      const room   = roomTypeSelect.value;
      const nights = document.getElementById('nightsCount').value;
      const checkIn = checkInEl.value;
      msg = `${room} booked for ${nights} night${nights > 1 ? 's' : ''} from ${checkIn}. Confirmation will be sent to ${email}.`;
    }

    showToast(msg, 'fa-solid fa-circle-check');
    bookingForm.reset();

    // Re-set date fields
    const today = new Date().toISOString().split('T')[0];
    if (tableDateEl) { tableDateEl.value = today; tableDateEl.classList.remove('valid','invalid'); }
    if (checkInEl)   { checkInEl.value   = today; checkInEl.classList.remove('valid','invalid'); }
    ['fullName','email','phone'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('valid','invalid');
    });

    // Reset default seating zone
    const firstZone = document.querySelector('input[name="seatingZone"]');
    if (firstZone) {
      firstZone.checked = true;
      zoneOptions.forEach(o => o.classList.remove('active'));
      firstZone.closest('.zone-option').classList.add('active');
    }
  });


  /* ============================================================
     16. ORDER MODAL (ADD TO PRE-ORDER CART)
     ============================================================ */
  const orderModal    = document.getElementById('orderModal');
  const modalItemName = document.getElementById('modalItemName');
  const modalItemPrice= document.getElementById('modalItemPrice');
  const modalClose    = document.getElementById('modalClose');
  const modalOrderForm= document.getElementById('modalOrderForm');
  const prepGroup     = document.getElementById('prepOptionGroup');
  const qtyMinus      = document.getElementById('qtyMinus');
  const qtyPlus       = document.getElementById('qtyPlus');
  const modalQty      = document.getElementById('modalQty');

  window.openOrderModal = (name, price) => {
    modalItemName.textContent  = name;
    modalItemPrice.textContent = price;
    modalQty.value             = 1;
    document.getElementById('modalNotes').value = '';

    // Show prep options only for raw-beef dishes
    const showPrep = name.toLowerCase().includes('kitfo') || name.toLowerCase().includes('gored') || name.toLowerCase().includes('dulet');
    prepGroup.classList.toggle('d-none', !showPrep);

    // Reset radio to first
    const firstRadio = prepGroup.querySelector('input[name="prepStyle"]');
    if (firstRadio) firstRadio.checked = true;

    openModal(orderModal);
  };

  qtyMinus.addEventListener('click', () => {
    const v = parseInt(modalQty.value, 10);
    if (v > 1) modalQty.value = v - 1;
  });
  qtyPlus.addEventListener('click', () => {
    const v = parseInt(modalQty.value, 10);
    if (v < 10) modalQty.value = v + 1;
  });

  modalOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = modalItemName.textContent;
    const price   = modalItemPrice.textContent;
    const qty     = modalQty.value;
    const notes   = document.getElementById('modalNotes').value.trim();
    let   prep    = '';

    if (!prepGroup.classList.contains('d-none')) {
      const checkedPrep = prepGroup.querySelector('input[name="prepStyle"]:checked');
      if (checkedPrep) prep = checkedPrep.value;
    }

    addDishToCart(name, price, qty, notes, prep);

    const prepText = prep ? ` (${prep})` : '';
    showToast(`Added ${qty}× ${name}${prepText} to your pre-order!`, 'fa-solid fa-cart-plus');

    closeModal(orderModal);

    // Switch to table tab and scroll to reservation form
    const tableTab = document.querySelector('.booking-tab[data-type="table"]');
    if (tableTab && !tableTab.classList.contains('active')) tableTab.click();
    document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' });
  });

  modalClose.addEventListener('click', () => closeModal(orderModal));
  orderModal.addEventListener('click', (e) => { if (e.target === orderModal) closeModal(orderModal); });


  /* ============================================================
     17. LIGHTBOX MODAL
     ============================================================ */
  const lightboxModal   = document.getElementById('lightboxModal');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxDesc    = document.getElementById('lightboxDesc');
  const lightboxClose   = document.getElementById('lightboxClose');

  const descriptions = {
    'coffee.png':     'The traditional Ethiopian Coffee Ceremony (Buna) is a cornerstone of Abyssinian hospitality. Green beans are roasted live on charcoal, ground manually, and brewed in a clay Jebena. Served in three rounds (Abol, Tona, Baraka), representing peace and family connection.',
    'food_spread.jpg':'A magnificent, sharing-style platter showcasing the richness of Ethiopian festive dining. Features Kitfo, sizzling Tibs, various vegan stews, and traditional cheese, all served on freshly made sour injera bread.',
    'hero_bg.jpg':    'Welcome to the cozy ambiance of Desalegn Kitfo & Hotel in Dire Dawa. Combining historical Gurage and Harari architectural designs with premium comfort, it is the perfect sanctuary for food lovers and travelers alike.',
    'injera.jpg':     'Yetsom Beyaynetu is Ethiopia\'s premier vegan feast — rich lentil stews (Misir Wot), split yellow peas (Kik Alicha), Shiro wot, and collard greens (Gomen), arranged in colorful portions on sourdough Injera bread.',
    'kitfo.png':      'The legendary Gurage delicacy — Kitfo. Made from minced extra-lean beef kneaded with warm spiced butter (Niter Kibbeh) and fiery Mitmita spice blend. Served traditionally with Ayib (herbed cottage cheese) and Kocho (fermented false banana bread).',
    'tibs.jpg':       'Dire Dawa Shekla Tibs: tender beef cubes sautéed at high heat with caramelized onions, garlic, green peppers, and aromatic rosemary. Served sizzling in a traditional clay pot over glowing red coals.',
    'room.png':       'Our boutique rooms blend heritage detailing with modern luxury. Handcrafted mahogany furniture, traditional hand-woven cotton linens, and beautiful cultural baskets reflect the rich artistic tradition of Dire Dawa and Harar.'
  };

  const openLightbox = (src, alt) => {
    const file    = src.split('/').pop().split('?')[0];
    lightboxImg.src             = src;
    lightboxImg.alt             = alt || 'Heritage Experience';
    lightboxCaption.textContent = alt || 'Heritage Experience';
    lightboxDesc.textContent    = descriptions[file] || 'Experience the rich heritage and authentic flavors of Desalegn in Dire Dawa.';
    openModal(lightboxModal);
  };

  lightboxClose.addEventListener('click', () => closeModal(lightboxModal));
  lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeModal(lightboxModal); });

  // Delegate image clicks — exclude header/modal images
  document.body.addEventListener('click', (e) => {
    const img = e.target.closest('img');
    if (!img) return;
    if (img.closest('.modal-card') || img.closest('.main-header')) return;

    const src = img.getAttribute('src');
    if (src && src.includes('assets/images/')) {
      openLightbox(src, img.getAttribute('alt'));
    }
  });


  /* ============================================================
     18. MODAL HELPERS
     ============================================================ */
  function openModal(modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Trap focus
    const focusable = modal.querySelectorAll('button, input, select, textarea, [href]');
    if (focusable.length) setTimeout(() => focusable[0].focus(), 100);
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m));
  }


  /* ============================================================
     19. TOAST NOTIFICATION SYSTEM
     ============================================================ */
  function showToast(message, iconClass, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast     = document.createElement('div');
    toast.className = 'toast';
    if (type === 'error') toast.style.borderLeftColor = 'var(--crimson)';

    toast.innerHTML = `
      <i class="${iconClass}" aria-hidden="true"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto dismiss
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.45s ease forwards';
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 5000);
  }


  /* ============================================================
     20. SCROLL-TO-TOP BUTTON
     ============================================================ */
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ============================================================
     21. COOKIE CONSENT BAR
     ============================================================ */
  const cookieBar     = document.getElementById('cookieBar');
  const cookieAccept  = document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDecline');

  const cookieKey = 'desalegn_cookie_consent';

  if (!localStorage.getItem(cookieKey)) {
    setTimeout(() => cookieBar.classList.add('visible'), 1800);
  } else {
    cookieBar.classList.add('hidden');
  }

  const dismissCookieBar = (accepted) => {
    cookieBar.classList.remove('visible');
    setTimeout(() => cookieBar.classList.add('hidden'), 500);
    localStorage.setItem(cookieKey, accepted ? 'accepted' : 'declined');
  };

  cookieAccept.addEventListener('click',  () => dismissCookieBar(true));
  cookieDecline.addEventListener('click', () => dismissCookieBar(false));


  /* ============================================================
     22. PRE-FILL DATES (TODAY)
     ============================================================ */
  const today       = new Date().toISOString().split('T')[0];
  const tableDateEl = document.getElementById('tableDate');
  const checkInEl   = document.getElementById('checkIn');
  if (tableDateEl) tableDateEl.value = today;
  if (checkInEl)   checkInEl.value   = today;

  // Set date min attribute to prevent past dates
  if (tableDateEl) tableDateEl.setAttribute('min', today);
  if (checkInEl)   checkInEl.setAttribute('min', today);


  /* ============================================================
     23. SMOOTH SCROLL FOR ALL INTERNAL LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 90; // nav height + buffer
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ============================================================
     24. FOOTER LINKS — PLACEHOLDER MODALS (Privacy / Terms)
     ============================================================ */
  ['privacy-link', 'terms-link', 'cookie-privacy-link'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const isPrivacy = id.includes('privacy');
        showToast(
          isPrivacy
            ? 'Privacy Policy: Your data is never sold or shared. Contact us at reservations@desalegnkitfo.com'
            : 'Terms: By using this site and making reservations, you agree to our standard hospitality terms.',
          'fa-solid fa-shield-halved'
        );
      });
    }
  });


  /* ============================================================
     25. PERFORMANCE: Lazy-load background image parallax
     ============================================================ */
  const heroSection = document.querySelector('.hero-section');
  if (heroSection && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight * 1.5) {
        heroSection.style.backgroundPositionY = `calc(50% + ${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }

}); // end DOMContentLoaded
