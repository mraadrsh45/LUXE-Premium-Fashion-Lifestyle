/* ================================================================
   LUXE STORE — main.js
   Vanilla JavaScript — Interactive Features
   ================================================================ */

'use strict';

// ================================================================
// 1. PRODUCT DATA (used by Quick View & Cart)
// ================================================================
const PRODUCTS = {
  1: {
    id: 1, name: 'Leather Tote Bag', category: 'Handbags',
    price: 249, oldPrice: 320,
    image: 'assets/images/product1.png',
    description: 'Crafted from full-grain Italian leather, this tote bag combines everyday practicality with timeless luxury. Featuring a spacious interior, gold-tone hardware, and hand-stitched detailing.',
    sizes: ['S', 'M', 'L'],
    rating: 4.5, reviews: 128,
  },
  2: {
    id: 2, name: 'Minimalist Sneakers', category: 'Footwear',
    price: 189, oldPrice: null,
    image: 'assets/images/product2.png',
    description: 'Ultra-premium minimalist sneakers featuring a hand-crafted leather upper, memory foam insoles, and a vulcanized rubber sole. Where comfort meets understated luxury.',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    rating: 5, reviews: 95,
  },
  3: {
    id: 3, name: 'Prestige Timepiece', category: 'Watches',
    price: 599, oldPrice: 799,
    image: 'assets/images/product3.png',
    description: 'Swiss movement enclosed in a stainless steel case with gold-plated indices. Water-resistant to 50m. Sapphire crystal glass. A statement on your wrist.',
    sizes: ['One Size'],
    rating: 4.5, reviews: 74,
  },
  4: {
    id: 4, name: 'Silk Emerald Scarf', category: 'Accessories',
    price: 129, oldPrice: null,
    image: 'assets/images/product4.png',
    description: 'Hand-printed 100% mulberry silk scarf in rich emerald and antique gold tones. Inspired by Art Deco botanical motifs. Versatile — wear as a scarf, bag accessory, or headband.',
    sizes: ['One Size'],
    rating: 5, reviews: 212,
  },
};

// ================================================================
// 2. STATE
// ================================================================
const state = {
  cart: [],
  isDarkMode: true,
  currentTestimonial: 0,
  totalTestimonials: 4,
};

// ================================================================
// 3. DOM READY
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  initAnnouncement();
  initNavbar();
  initThemeToggle();
  initSearch();
  initProductFilter();
  initCart();
  initCountdown();
  initTestimonialsSlider();
  initNewsletterForm();
  initScrollAnimations();
  initCountUpStats();
  initBackToTop();
});

// ================================================================
// 4. ANNOUNCEMENT BAR
// ================================================================
function initAnnouncement() {
  const bar = document.getElementById('announcement-bar');
  const closeBtn = document.getElementById('close-announcement');
  if (!bar || !closeBtn) return;

  if (sessionStorage.getItem('luxe-announcement-closed') === 'true') {
    bar.remove();
    return;
  }

  closeBtn.addEventListener('click', () => {
    bar.style.maxHeight = bar.offsetHeight + 'px';
    bar.style.overflow = 'hidden';
    bar.style.transition = 'max-height 0.4s ease, opacity 0.4s ease, padding 0.4s ease';
    requestAnimationFrame(() => {
      bar.style.maxHeight = '0';
      bar.style.opacity = '0';
      bar.style.paddingTop = '0';
      bar.style.paddingBottom = '0';
    });
    setTimeout(() => {
      bar.remove();
      sessionStorage.setItem('luxe-announcement-closed', 'true');
    }, 420);
  });
}

// ================================================================
// 5. NAVBAR SCROLL EFFECT
// ================================================================
function initNavbar() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ================================================================
// 6. DARK / LIGHT THEME TOGGLE
// ================================================================
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  if (!btn || !icon) return;

  // Restore preference
  if (localStorage.getItem('luxe-theme') === 'light') {
    document.body.classList.add('light-mode');
    state.isDarkMode = false;
    icon.className = 'bi bi-sun-fill';
  }

  btn.addEventListener('click', () => {
    state.isDarkMode = !state.isDarkMode;
    document.body.classList.toggle('light-mode', !state.isDarkMode);
    icon.className = state.isDarkMode ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
    localStorage.setItem('luxe-theme', state.isDarkMode ? 'dark' : 'light');

    // Ripple effect
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => btn.style.transform = '', 150);
  });
}

// ================================================================
// 7. SEARCH OVERLAY
// ================================================================
function initSearch() {
  const overlay = document.getElementById('search-overlay');
  const openBtn = document.getElementById('search-toggle');
  const closeBtn = document.getElementById('search-close');
  const input = document.getElementById('search-input');
  if (!overlay || !openBtn) return;

  openBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => input && input.focus(), 300);
    document.body.style.overflow = 'hidden';
  });

  const closeSearch = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (input) input.value = '';
  };

  closeBtn && closeBtn.addEventListener('click', closeSearch);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeSearch();
  });
}

window.fillSearch = (term) => {
  const input = document.getElementById('search-input');
  if (input) {
    input.value = term;
    input.focus();
  }
};

// ================================================================
// 8. PRODUCT FILTER TABS
// ================================================================
function initProductFilter() {
  const tabs = document.querySelectorAll('#filter-tabs .filter-btn');
  const items = document.querySelectorAll('#products-grid .product-item');
  if (!tabs.length || !items.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Filter products
      items.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;
        if (show) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ================================================================
// 9. CART
// ================================================================
function initCart() {
  const cartBtn = document.getElementById('cart-btn');
  const closeBtn = document.getElementById('cart-close');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeBtn) closeBtn.addEventListener('click', closeCart);

  renderCart();
}

window.addToCart = (id, name, price) => {
  const existing = state.cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, name, price, qty: 1, image: PRODUCTS[id]?.image || '' });
  }
  renderCart();
  openCart();
  showToast(`<i class="bi bi-check-circle-fill me-2"></i> <strong>${name}</strong> added to your cart!`);
};

function renderCart() {
  const list = document.getElementById('cart-items-list');
  const empty = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');
  const badge = document.getElementById('cart-count');
  const itemCount = document.getElementById('cart-item-count');
  const totalEl = document.getElementById('cart-total');

  if (!list) return;

  const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = state.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  if (badge) badge.textContent = totalItems;
  if (itemCount) itemCount.textContent = totalItems;
  if (totalEl) totalEl.textContent = '$' + totalPrice.toFixed(2);

  if (state.cart.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = '';
    if (footer) footer.style.display = 'none';
    return;
  }

  if (empty) empty.style.display = 'none';
  if (footer) footer.style.display = '';

  list.innerHTML = state.cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove ${item.name} from cart">
        <i class="bi bi-trash3"></i>
      </button>
    </div>
  `).join('');
}

window.changeQty = (id, delta) => {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart();
};

window.removeFromCart = (id) => {
  state.cart = state.cart.filter(i => i.id !== id);
  renderCart();
};

window.openCart = () => {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeCart = () => {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
};

// ================================================================
// 10. QUICK VIEW MODAL
// ================================================================
window.openQuickView = (id) => {
  const product = PRODUCTS[id];
  if (!product) return;

  const stars = Math.round(product.rating);
  const starsHTML = Array.from({ length: 5 }, (_, i) =>
    `<i class="bi bi-star${i < stars ? '-fill' : i + 0.5 <= product.rating ? '-half' : ''}"></i>`
  ).join('');

  const oldPriceHTML = product.oldPrice
    ? `<span class="product-price-old ms-2">$${product.oldPrice.toFixed(2)}</span>`
    : '';

  const sizesHTML = product.sizes.map(s =>
    `<button class="size-btn" onclick="selectSize(this)">${s}</button>`
  ).join('');

  const content = document.getElementById('quick-view-content');
  if (!content) return;

  content.innerHTML = `
    <div class="col-md-6">
      <img src="${product.image}" alt="${product.name}" style="width:100%; height:400px; object-fit:cover;" />
    </div>
    <div class="col-md-6" style="padding:40px 32px;">
      <span style="font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold);">${product.category}</span>
      <h2 style="font-family:var(--font-display); font-size:1.8rem; font-weight:400; margin:8px 0; color:var(--text-primary);">${product.name}</h2>
      <div style="color:var(--gold); margin-bottom:8px;">${starsHTML} <span style="color:var(--text-muted); font-size:0.8rem;">(${product.reviews} reviews)</span></div>
      <div style="margin-bottom:20px;">
        <span style="font-family:var(--font-display); font-size:1.5rem; font-weight:600; color:var(--text-primary);">$${product.price.toFixed(2)}</span>
        ${oldPriceHTML}
      </div>
      <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.8; margin-bottom:24px;">${product.description}</p>
      ${product.sizes[0] !== 'One Size' ? `
        <div style="margin-bottom:20px;">
          <p style="font-size:0.72rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-muted); margin-bottom:10px;">Select Size</p>
          <div class="d-flex flex-wrap gap-2">${sizesHTML}</div>
        </div>
      ` : ''}
      <button class="btn btn-luxe-primary w-100" onclick="addToCart(${product.id}, '${product.name}', ${product.price}); bootstrap.Modal.getInstance(document.getElementById('quickViewModal')).hide();">
        <i class="bi bi-bag-plus me-2"></i> Add to Cart
      </button>
    </div>
  `;

  // Size button styles (injected inline since they're dynamic)
  document.querySelectorAll('.size-btn').forEach(btn => {
    Object.assign(btn.style, {
      background: 'none',
      border: '1px solid var(--border-subtle)',
      color: 'var(--text-secondary)',
      padding: '6px 14px',
      borderRadius: '4px',
      fontSize: '0.82rem',
      cursor: 'pointer',
      transition: 'var(--transition)',
    });
  });

  const modal = new bootstrap.Modal(document.getElementById('quickViewModal'));
  modal.show();
};

window.selectSize = (btn) => {
  document.querySelectorAll('.size-btn').forEach(b => {
    Object.assign(b.style, { background: 'none', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' });
  });
  Object.assign(btn.style, { background: 'var(--gold)', borderColor: 'var(--gold)', color: '#0a0a0f', fontWeight: '600' });
};

// ================================================================
// 11. TOAST NOTIFICATION
// ================================================================
function showToast(msg) {
  const toastEl = document.getElementById('cart-toast');
  const msgEl = document.getElementById('toast-message');
  if (!toastEl || !msgEl) return;
  msgEl.innerHTML = msg;
  const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
  toast.show();
}

// ================================================================
// 12. COUNTDOWN TIMER (12 hour sale countdown)
// ================================================================
function initCountdown() {
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  if (!hoursEl) return;

  // Target: midnight tonight
  const now = new Date();
  const target = new Date(now);
  target.setHours(23, 59, 59, 999);

  function tick() {
    const diff = target - new Date();
    if (diff <= 0) {
      hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = '00';
      return;
    }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}

// ================================================================
// 13. TESTIMONIALS SLIDER
// ================================================================
function initTestimonialsSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dots = document.querySelectorAll('#slider-dots .dot');
  if (!track) return;

  const goTo = (index) => {
    state.currentTestimonial = (index + state.totalTestimonials) % state.totalTestimonials;
    track.style.transform = `translateX(-${state.currentTestimonial * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === state.currentTestimonial));
  };

  prevBtn?.addEventListener('click', () => goTo(state.currentTestimonial - 1));
  nextBtn?.addEventListener('click', () => goTo(state.currentTestimonial + 1));
  dots.forEach(dot => dot.addEventListener('click', () => goTo(+dot.dataset.index)));

  // Auto-advance
  let autoSlide = setInterval(() => goTo(state.currentTestimonial + 1), 5000);
  track.parentElement?.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.parentElement?.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goTo(state.currentTestimonial + 1), 5000);
  });

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(state.currentTestimonial + (diff > 0 ? 1 : -1));
  });
}

// ================================================================
// 14. NEWSLETTER FORM VALIDATION
// ================================================================
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    // Clear previous errors
    clearErrors();

    const nameInput = document.getElementById('nf-name');
    const emailInput = document.getElementById('nf-email');
    const consentInput = document.getElementById('nf-consent');

    // Validate Name
    const name = nameInput.value.trim();
    if (!name) {
      showError('name-error', nameInput, 'Please enter your full name.');
      isValid = false;
    } else if (name.length < 2) {
      showError('name-error', nameInput, 'Name must be at least 2 characters.');
      isValid = false;
    }

    // Validate Email
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showError('email-error', emailInput, 'Please enter your email address.');
      isValid = false;
    } else if (!emailRegex.test(email)) {
      showError('email-error', emailInput, 'Please enter a valid email address.');
      isValid = false;
    }

    // Validate Consent
    if (!consentInput.checked) {
      showError('consent-error', null, 'You must agree to receive marketing emails.');
      isValid = false;
    }

    if (!isValid) return;

    // Simulate form submission
    const submitBtn = document.getElementById('nf-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    btnLoader.classList.remove('d-none');

    await new Promise(resolve => setTimeout(resolve, 1800));

    // Show success
    submitBtn.style.display = 'none';
    const successEl = document.getElementById('form-success');
    if (successEl) successEl.classList.remove('d-none');
    form.reset();
  });

  // Live validation on input
  ['nf-name', 'nf-email'].forEach(id => {
    const inputEl = document.getElementById(id);
    if (!inputEl) return;
    inputEl.addEventListener('input', () => {
      const errId = id === 'nf-name' ? 'name-error' : 'email-error';
      const errEl = document.getElementById(errId);
      if (errEl) errEl.textContent = '';
      inputEl.classList.remove('input-error');
    });
  });
}

function showError(errorId, inputEl, message) {
  const err = document.getElementById(errorId);
  if (err) err.textContent = message;
  if (inputEl) inputEl.classList.add('input-error');
}

function clearErrors() {
  ['name-error', 'email-error', 'consent-error'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  ['nf-name', 'nf-email'].forEach(id => {
    document.getElementById(id)?.classList.remove('input-error');
  });
}

// ================================================================
// 15. SCROLL ANIMATIONS (Intersection Observer)
// ================================================================
function initScrollAnimations() {
  const elements = document.querySelectorAll(
    '.product-card, .category-card, .feature-card, .testimonial-card, .section-header, .newsletter-inner, .promo-inner'
  );
  elements.forEach(el => el.classList.add('animate-on-scroll'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Staggered animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ================================================================
// 16. COUNT-UP STATS ANIMATION
// ================================================================
function initCountUpStats() {
  const stats = document.querySelectorAll('.stat-number[data-target]');
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const update = () => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current < target) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString();
      };
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach(el => observer.observe(el));
}

// ================================================================
// 17. BACK TO TOP
// ================================================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
