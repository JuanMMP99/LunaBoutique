// ========================================
// INICIALIZACION DE LA TIENDA
// ========================================

let activeFilter = "Todos";
let checkoutVisible = false;

function showToast(msg) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 3000);
}

function renderFilters() {
  const filtersEl = document.getElementById('filters');
  if (!filtersEl) return;
  
  const cats = ["Todos", ...new Set(productos.map(p => p.categoria))];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat === activeFilter ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeFilter = cat;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
    });
    filtersEl.appendChild(btn);
  });
}

function renderProducts() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;
  
  const filtered = activeFilter === 'Todos' ? productos : productos.filter(p => p.categoria === activeFilter);
  productGrid.innerHTML = '';
  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.imagenUrl}" alt="${p.nombre}" loading="lazy" onerror="this.src='${CONFIG.images.fallback}'">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <div class="product-add-overlay">Ver producto →</div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.categoria}</p>
        <h3 class="product-name">${p.nombre}</h3>
        <p class="product-price">$${p.precio.toLocaleString('es-MX')} MXN</p>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    productGrid.appendChild(card);
  });
}

function renderMarquee() {
  const marqueeInner = document.getElementById('marqueeInner');
  if (!marqueeInner) return;
  
  let content = '';
  for (let i = 0; i < 2; i++) {
    CONFIG.marqueeItems.forEach(item => {
      content += `<span class="marquee-item">${item}</span><span class="marquee-dot">✦</span>`;
    });
  }
  marqueeInner.innerHTML = content;
}

function renderFooter() {
  const footerLogo = document.getElementById('footerLogo');
  const footerSlogan = document.getElementById('footerSlogan');
  const footerDesc = document.getElementById('footerDesc');
  const footerLocation = document.getElementById('footerLocation');
  const footerCopyright = document.getElementById('footerCopyright');
  const footerContactLinks = document.getElementById('footerContactLinks');
  const footerSocialLinks = document.getElementById('footerSocialLinks');
  const footerInfoLinks = document.getElementById('footerInfoLinks');
  
  if (footerLogo) footerLogo.innerHTML = `${CONFIG.storeName}<span>.</span>`;
  if (footerSlogan) footerSlogan.textContent = `"${CONFIG.storeSlogan}"`;
  if (footerDesc) footerDesc.textContent = CONFIG.footerDesc;
  if (footerCopyright) footerCopyright.textContent = CONFIG.footerCopyright;
  
  if (footerLocation) {
    footerLocation.innerHTML = `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      ${CONFIG.footerLocation}
    `;
  }
  
  if (footerContactLinks) {
    footerContactLinks.innerHTML = `
      <li><a href="${CONFIG.whatsappUrl}" target="_blank">WhatsApp: ${CONFIG.whatsappNumber}</a></li>
      <li><a href="${CONFIG.instagramUrl}" target="_blank">@${CONFIG.instagramHandle}</a></li>
      <li><a href="#catalogo">Ver coleccion</a></li>
    `;
  }
  
  if (footerSocialLinks) {
    footerSocialLinks.innerHTML = `
      <a href="${CONFIG.whatsappUrl}" target="_blank" title="WhatsApp">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
      <a href="${CONFIG.instagramUrl}" target="_blank" title="Instagram">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
    `;
  }
  
  if (footerInfoLinks) {
    footerInfoLinks.innerHTML = CONFIG.footerInfoLinks.map(link => 
      `<li><a href="${link.href}">${link.text}</a></li>`
    ).join('');
  }
}

function renderHero() {
  const heroLabel = document.getElementById('heroLabel');
  const heroTitle = document.getElementById('heroTitle');
  const heroSlogan = document.getElementById('heroSlogan');
  const heroImg = document.getElementById('heroImg');
  const heroOverlayTitle = document.getElementById('heroOverlayTitle');
  const heroOverlayText = document.getElementById('heroOverlayText');
  const navLogo = document.getElementById('navLogo');
  const contactoLink = document.getElementById('contactoLink');
  
  if (heroLabel) heroLabel.textContent = CONFIG.heroLabel;
  if (heroTitle) heroTitle.innerHTML = CONFIG.heroTitle;
  if (heroSlogan) heroSlogan.textContent = CONFIG.heroSlogan;
  if (heroImg) heroImg.src = CONFIG.images.hero;
  if (heroOverlayTitle) heroOverlayTitle.textContent = CONFIG.heroOverlayTitle;
  if (heroOverlayText) heroOverlayText.textContent = CONFIG.heroOverlayText;
  if (navLogo) navLogo.innerHTML = `${CONFIG.storeName}<span>.</span>`;
  if (contactoLink) contactoLink.href = CONFIG.whatsappUrl;
}

function renderAbout() {
  const aboutImg = document.getElementById('aboutImg');
  const aboutTitle = document.getElementById('aboutTitle');
  const aboutText = document.getElementById('aboutText');
  const aboutTags = document.getElementById('aboutTags');
  
  if (aboutImg) aboutImg.src = CONFIG.images.about;
  if (aboutTitle) aboutTitle.innerHTML = CONFIG.aboutTitle;
  if (aboutText) aboutText.textContent = CONFIG.aboutText;
  
  if (aboutTags) {
    aboutTags.innerHTML = CONFIG.aboutTags.map(tag => `<span class="about-tag">${tag}</span>`).join('');
  }
}

function renderDeliveryPaymentOptions() {
  const deliverySelect = document.getElementById('deliveryMethod');
  const paymentSelect = document.getElementById('paymentMethod');
  
  if (deliverySelect) {
    deliverySelect.innerHTML = '<option value="">-- Seleccionar --</option>' + 
      CONFIG.deliveryOptions.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('');
  }
  
  if (paymentSelect) {
    paymentSelect.innerHTML = '<option value="">-- Seleccionar --</option>' + 
      CONFIG.paymentOptions.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('');
  }
}

function initCheckoutEvents() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const whatsappBtn = document.getElementById('whatsappBtn');
  
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      checkoutVisible = !checkoutVisible;
      const checkoutForm = document.getElementById('checkoutForm');
      if (checkoutForm) checkoutForm.style.display = checkoutVisible ? 'block' : 'none';
      checkoutBtn.style.display = checkoutVisible ? 'none' : 'flex';
    });
  }
  
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', sendWhatsAppOrder);
  }
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initCartEvents() {
  const cartToggle = document.getElementById('cartToggle');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  
  if (cartToggle) cartToggle.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
}

function init() {
  renderHero();
  renderFooter();
  renderAbout();
  renderMarquee();
  renderFilters();
  renderProducts();
  renderDeliveryPaymentOptions();
  initModalEvents();
  initCartEvents();
  initCheckoutEvents();
  initNavScroll();
  updateCartUI();
}

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);