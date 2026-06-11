const STORAGE_KEYS = {
    cart: 'novamart-cart',
    theme: 'novamart-theme'
};

const PRODUCTS = [
    {
        id: 'aurora-headphones',
        title: 'Aurora Noise-Canceling Headphones',
        category: 'Electronics',
        price: 179,
        rating: 4.8,
        discount: 25,
        image: 'https://images.unsplash.com/photo-1518441902117-f0a3b6b3bca3?auto=format&fit=crop&w=900&q=80',
        description: 'Wireless over-ear headphones with adaptive sound profiles and a travel-ready case.'
    },
    {
        id: 'luma-smartwatch',
        title: 'Luma Smartwatch Pro',
        category: 'Electronics',
        price: 249,
        rating: 4.7,
        discount: 15,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        description: 'A sleek smartwatch with health tracking, notifications, and multi-day battery life.'
    },
    {
        id: 'kindred-chair',
        title: 'Kindred Accent Chair',
        category: 'Home',
        price: 329,
        rating: 4.9,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        description: 'A comfortable lounge chair with premium fabric and a warm, modern silhouette.'
    },
    {
        id: 'atlas-duffel',
        title: 'Atlas Utility Duffel',
        category: 'Accessories',
        price: 99,
        rating: 4.6,
        discount: 10,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        description: 'Durable weekend bag with smart pockets, weather-resistant material, and padded handles.'
    },
    {
        id: 'studio-jacket',
        title: 'Studio Field Jacket',
        category: 'Fashion',
        price: 139,
        rating: 4.7,
        discount: 30,
        image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
        description: 'A versatile layered jacket designed for everyday wear and crisp styling.'
    },
    {
        id: 'pulse-foam-mat',
        title: 'Pulse Foam Training Mat',
        category: 'Fitness',
        price: 59,
        rating: 4.5,
        discount: 18,
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
        description: 'High-density mat with extra grip and comfort for yoga, mobility, and recovery.'
    },
    {
        id: 'sierra-lamp',
        title: 'Sierra Ambient Lamp',
        category: 'Home',
        price: 84,
        rating: 4.4,
        discount: 12,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
        description: 'Soft ambient lighting with a sculptural base that works in desks, shelves, and bedrooms.'
    },
    {
        id: 'nord-runner',
        title: 'Nord Performance Runner',
        category: 'Fashion',
        price: 145,
        rating: 4.8,
        discount: 22,
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
        description: 'Lightweight everyday sneakers with responsive cushioning and a clean profile.'
    },
    {
        id: 'core-kettlebell',
        title: 'Core Kettlebell Set',
        category: 'Fitness',
        price: 119,
        rating: 4.9,
        discount: 14,
        image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80',
        description: 'Space-saving training set for strength work and functional movement routines.'
    },
    {
        id: 'atelier-wallet',
        title: 'Atelier Leather Wallet',
        category: 'Accessories',
        price: 74,
        rating: 4.6,
        discount: 16,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80',
        description: 'Slim, refined wallet with premium stitching and enough room for daily essentials.'
    },
    {
        id: 'echo-speaker',
        title: 'Echo Mini Speaker',
        category: 'Electronics',
        price: 89,
        rating: 4.5,
        discount: 19,
        image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80',
        description: 'Compact speaker with room-filling sound, Bluetooth pairing, and a premium mesh finish.'
    },
    {
        id: 'linen-set',
        title: 'Linen Bedding Set',
        category: 'Home',
        price: 189,
        rating: 4.7,
        discount: 21,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        description: 'Breathable bedding with a soft hand feel and a neutral palette for modern interiors.'
    }
];

const state = {
    search: '',
    category: 'All'
};

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

document.addEventListener('DOMContentLoaded', () => {
    applySavedTheme();
    bindSharedActions();
    renderCategoryFilters();
    renderProductGrids();
    renderCartViews();
    setupRevealAnimations();
    preselectCategoryFromQuery();
    refreshCartUI();
    wirePageForms();
    hydrateNavActiveState();
});

function bindSharedActions() {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', toggleTheme));
    document.querySelectorAll('[data-cart-toggle]').forEach((button) => button.addEventListener('click', openCartDrawer));
    document.querySelectorAll('[data-cart-close]').forEach((button) => button.addEventListener('click', closeCartDrawer));
    document.querySelectorAll('[data-modal-close]').forEach((button) => button.addEventListener('click', closeQuickView));
    document.querySelectorAll('[data-menu-toggle]').forEach((button) => button.addEventListener('click', toggleMobileMenu));
    document.querySelectorAll('[data-categories-toggle]').forEach((button) => button.addEventListener('click', toggleCategoryMenu));
    document.querySelectorAll('[data-search-input]').forEach((input) => input.addEventListener('input', onSearchInput));
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onEscapeKey);
}

function renderCategoryFilters() {
    document.querySelectorAll('[data-category-filters]').forEach((container) => {
        container.innerHTML = ['All', ...new Set(PRODUCTS.map((product) => product.category))]
            .map((category) => `<button class="filter-chip ${category === state.category ? 'is-active' : ''}" type="button" data-category-chip data-category="${category}">${category}</button>`)
            .join('');
    });
    document.querySelectorAll('[data-category-chip]').forEach((button) => {
        button.addEventListener('click', () => {
            state.category = button.dataset.category;
            renderCategoryFilters();
            renderProductGrids();
        });
    });
}

function renderProductGrids() {
    const products = getVisibleProducts();
    document.querySelectorAll('[data-product-grid]').forEach((grid) => {
        const limit = Number(grid.dataset.productLimit || products.length);
        grid.innerHTML = products.slice(0, limit).map((product) => productCardMarkup(product)).join('') || emptyStateMarkup();
    });
    bindProductActions();
}

function getVisibleProducts() {
    const query = state.search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
        const matchesCategory = state.category === 'All' || product.category === state.category;
        const matchesSearch = !query || [product.title, product.category, product.description].join(' ').toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
}

function productCardMarkup(product) {
    const previousPrice = Math.round(product.price / (1 - product.discount / 100));
    return `
    <article class="product-card reveal is-visible" data-product-id="${product.id}">
      <div class="product-card__media">
        <img src="${product.image}" alt="${product.title}">
        <span class="discount-badge">-${product.discount}%</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta"><span>${product.category}</span><span class="rating">★ ${product.rating.toFixed(1)}</span></div>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <div class="price-row"><span class="price">${money.format(product.price)}</span><span class="price--muted">${money.format(previousPrice)}</span></div>
        <div class="product-card__actions">
          <button class="button button--primary" type="button" data-add-to-cart="${product.id}">Add to cart</button>
          <button class="button button--ghost product-card__quick" type="button" data-quick-view="${product.id}">Quick view</button>
        </div>
      </div>
    </article>
  `;
}

function emptyStateMarkup() {
    return `
    <article class="content-card">
      <span class="eyebrow">No results</span>
      <h2>Nothing matched your current filters.</h2>
      <p>Try a broader search or switch categories.</p>
    </article>
  `;
}

function bindProductActions() {
    document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
        button.addEventListener('click', () => addToCart(button.dataset.addToCart, 1));
    });
    document.querySelectorAll('[data-quick-view]').forEach((button) => {
        button.addEventListener('click', () => openQuickView(button.dataset.quickView));
    });
}

function onSearchInput(event) {
    state.search = event.target.value;
    renderProductGrids();
}

function preselectCategoryFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category && [...new Set(PRODUCTS.map((product) => product.category)), 'All'].includes(category)) {
        state.category = category;
        renderCategoryFilters();
        renderProductGrids();
    }
}

function openQuickView(productId) {
    const product = PRODUCTS.find((entry) => entry.id === productId);
    if (!product) return;
    const modal = document.querySelector('[data-quick-view-modal]');
    const modalContent = document.querySelector('[data-modal-content]');
    const previousPrice = Math.round(product.price / (1 - product.discount / 100));
    modalContent.innerHTML = `
    <img class="cart-thumb" src="${product.image}" alt="${product.title}">
    <div>
      <span class="eyebrow">${product.category}</span>
      <h2>${product.title}</h2>
      <p>${product.description}</p>
      <div class="price-row"><span class="price">${money.format(product.price)}</span><span class="price--muted">${money.format(previousPrice)}</span></div>
      <p class="rating">★ ${product.rating.toFixed(1)} rating</p>
      <button class="button button--primary" type="button" data-add-to-cart="${product.id}">Add to cart</button>
    </div>
  `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    bindProductActions();
}

function closeQuickView() {
    const modal = document.querySelector('[data-quick-view-modal]');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
}

function openCartDrawer() {
    const drawer = document.querySelector('[data-cart-drawer]');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    refreshCartUI();
}

function closeCartDrawer() {
    const drawer = document.querySelector('[data-cart-drawer]');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
}

function toggleMobileMenu(event) {
    const button = event.currentTarget;
    const menu = document.querySelector('[data-mobile-menu]');
    if (!menu) return;
    const isOpen = menu.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
}

function toggleCategoryMenu(event) {
    const button = event.currentTarget;
    const panel = document.querySelector('[data-categories-panel]');
    if (!panel) return;
    const isOpen = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(isOpen));
}

function onDocumentClick(event) {
    const target = event.target;
    if (target.matches('[data-modal-close]')) closeQuickView();
    if (target.matches('[data-cart-close], .cart-drawer__backdrop')) closeCartDrawer();
    if (target.matches('[data-category-chip]')) {
        state.category = target.dataset.category;
        renderCategoryFilters();
        renderProductGrids();
    }
    if (target.closest('.modal') && !target.closest('.modal__panel')) closeQuickView();
}

function onEscapeKey(event) {
    if (event.key !== 'Escape') return;
    closeQuickView();
    closeCartDrawer();
    document.querySelector('[data-mobile-menu]')?.classList.remove('is-open');
}

function addToCart(productId, quantity) {
    const product = PRODUCTS.find((entry) => entry.id === productId);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((entry) => entry.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id: product.id, quantity, title: product.title, category: product.category, price: product.price, image: product.image, rating: product.rating, discount: product.discount });
    }
    saveCart(cart);
    refreshCartUI();
    showToast(`${product.title} added to your cart.`);
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || '[]');
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
}

function updateQuantity(productId, delta) {
    const cart = getCart();
    const entry = cart.find((item) => item.id === productId);
    if (!entry) return;
    entry.quantity += delta;
    const nextCart = cart.filter((item) => item.quantity > 0);
    saveCart(nextCart);
    refreshCartUI();
}

function removeItem(productId) {
    saveCart(getCart().filter((item) => item.id !== productId));
    refreshCartUI();
}

function refreshCartUI() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + item.quantity * item.price, 0);
    document.querySelectorAll('[data-cart-count]').forEach((counter) => { counter.textContent = String(count); });
    document.querySelectorAll('[data-cart-subtotal]').forEach((subtotalNode) => { subtotalNode.textContent = money.format(subtotal); });
    renderCartViews(cart);
}

function renderCartViews(cart = getCart()) {
    const itemMarkup = cart.length ? cart.map((item) => cartItemMarkup(item)).join('') : emptyCartMarkup();
    const drawerItems = document.querySelector('[data-cart-items]');
    if (drawerItems) drawerItems.innerHTML = itemMarkup;
    const pageItems = document.querySelector('[data-cart-page-items]');
    if (pageItems) pageItems.innerHTML = itemMarkup;
    const summary = document.querySelector('[data-cart-summary]');
    if (summary) summary.innerHTML = cartSummaryMarkup(cart);
    bindCartActions();
}

function cartItemMarkup(item) {
    const productTotal = item.quantity * item.price;
    return `
    <article class="cart-page__item" data-cart-item="${item.id}">
      <img class="cart-thumb" src="${item.image}" alt="${item.title}">
      <div>
        <strong>${item.title}</strong>
        <p>${item.category}</p>
        <div class="cart-controls">
          <button class="qty-btn" type="button" data-qty-change="${item.id}" data-delta="-1">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" type="button" data-qty-change="${item.id}" data-delta="1">+</button>
          <button class="button button--ghost" type="button" data-remove-item="${item.id}">Remove</button>
        </div>
      </div>
      <strong>${money.format(productTotal)}</strong>
    </article>
  `;
}

function emptyCartMarkup() {
    return `
    <article class="content-card">
      <span class="eyebrow">Cart empty</span>
      <h2>Add a few products to get started.</h2>
      <p>Browse the catalog and save items to your cart in one click.</p>
      <a class="button button--primary" href="products.html">Browse products</a>
    </article>
  `;
}

function cartSummaryMarkup(cart) {
    const subtotal = cart.reduce((total, item) => total + item.quantity * item.price, 0);
    const shipping = cart.length ? 14.95 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    return `
    <h2>Order summary</h2>
    <div class="summary-row"><span>Subtotal</span><strong>${money.format(subtotal)}</strong></div>
    <div class="summary-row"><span>Shipping</span><strong>${money.format(shipping)}</strong></div>
    <div class="summary-row"><span>Estimated tax</span><strong>${money.format(tax)}</strong></div>
    <div class="summary-row summary-row--strong"><span>Total</span><strong>${money.format(total)}</strong></div>
    <button class="button button--primary button--full" type="button">Proceed to checkout</button>
  `;
}

function bindCartActions() {
    document.querySelectorAll('[data-qty-change]').forEach((button) => {
        button.addEventListener('click', () => updateQuantity(button.dataset.qtyChange, Number(button.dataset.delta)));
    });
    document.querySelectorAll('[data-remove-item]').forEach((button) => {
        button.addEventListener('click', () => removeItem(button.dataset.removeItem));
    });
}

function showToast(message) {
    const region = document.querySelector('[data-toast-region]');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600);
}

function setupRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
    }, { threshold: 0.2 });
    elements.forEach((element) => observer.observe(element));
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    document.documentElement.dataset.theme = savedTheme;
    syncThemeIcon(savedTheme);
}

function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
    syncThemeIcon(nextTheme);
}

function syncThemeIcon(theme) {
    document.querySelectorAll('[data-theme-icon]').forEach((icon) => {
        icon.textContent = theme === 'dark' ? '☾' : '◐';
    });
}

function wirePageForms() {
    document.querySelector('[data-newsletter-form]')?.addEventListener('submit', (event) => {
        event.preventDefault();
        event.target.reset();
        showToast('Thanks for subscribing to NovaMart updates.');
    });
    document.querySelector('[data-contact-form]')?.addEventListener('submit', (event) => {
        event.preventDefault();
        event.target.reset();
        showToast('Message sent. We will reply within one business day.');
    });
}

function hydrateNavActiveState() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a[href]').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === current || (!current && href === 'index.html')) link.classList.add('is-active');
    });
}