// ========================================
// CARRITO DE COMPRAS
// ========================================

let cart = [];

function addToCart(product, size, qty) {
  const key = `${product.id}-${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, product, size, qty });
  }
  updateCartUI();
  showToast(`${product.nombre} anadido al carrito`);
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.product.precio * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) cartCountEl.textContent = count;

  const cartBodyEl = document.getElementById('cartBody');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartTotalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    if (cartBodyEl) cartBodyEl.innerHTML = `<div class="cart-empty"><p>${CONFIG.cartEmptyText}</p></div>`;
    if (cartFooterEl) cartFooterEl.style.display = 'none';
    return;
  }

  if (cartFooterEl) cartFooterEl.style.display = 'block';
  if (cartTotalEl) cartTotalEl.textContent = `$${total.toLocaleString('es-MX')} MXN`;

  if (cartBodyEl) {
    cartBodyEl.innerHTML = '';
    cart.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img class="cart-item-img" src="${item.product.imagenUrl}" alt="${item.product.nombre}" onerror="this.src='${CONFIG.images.fallback}'">
        <div>
          <p class="cart-item-name">${item.product.nombre}</p>
          <p class="cart-item-meta">Talla ${item.size}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" data-key="${item.key}" data-action="dec">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-key="${item.key}" data-action="inc">+</button>
          </div>
          <button class="cart-item-remove" data-key="${item.key}">Eliminar</button>
        </div>
        <div class="cart-item-price">$${(item.product.precio * item.qty).toLocaleString('es-MX')}</div>
      `;
      cartBodyEl.appendChild(row);
    });

    cartBodyEl.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        const action = btn.dataset.action;
        const item = cart.find(i => i.key === key);
        if (!item) return;
        if (action === 'inc') item.qty++;
        else if (action === 'dec') { item.qty--; if (item.qty <= 0) cart = cart.filter(i => i.key !== key); }
        updateCartUI();
      });
    });

    cartBodyEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        cart = cart.filter(i => i.key !== btn.dataset.key);
        updateCartUI();
      });
    });
  }
}

function openCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  if (cartSidebar) cartSidebar.classList.add('open');
  if (cartOverlay) cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (cartSidebar) cartSidebar.classList.remove('open');
  if (cartOverlay) cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
  
  if (checkoutForm) checkoutForm.style.display = 'none';
  if (checkoutBtn) checkoutBtn.textContent = 'Finalizar pedido →';
}

function sendWhatsAppOrder() {
  const name = document.getElementById('clientName')?.value.trim() || '';
  const deliver = document.getElementById('deliveryMethod')?.value || '';
  const payment = document.getElementById('paymentMethod')?.value || '';

  if (!name) { showToast('Por favor ingresa tu nombre'); return; }
  if (!deliver) { showToast('Por favor selecciona metodo de entrega'); return; }
  if (!payment) { showToast('Por favor selecciona metodo de pago'); return; }

  const total = cart.reduce((s, i) => s + i.product.precio * i.qty, 0);

  let msg = `LUNA BOUTIQUE -- Nuevo Pedido\n`;
  msg += `--------------------------------\n\n`;
  msg += `Cliente: ${name}\n\n`;
  msg += `Productos:\n`;
  cart.forEach(item => {
    msg += `  * ${item.product.nombre} -- Talla ${item.size} x${item.qty} = $${(item.product.precio * item.qty).toLocaleString('es-MX')} MXN\n`;
  });
  msg += `\nTotal: $${total.toLocaleString('es-MX')} MXN\n\n`;
  msg += `Entrega: ${deliver}\n`;
  msg += `Pago: ${payment}\n\n`;
  msg += `--------------------------------\n`;
  msg += `Pedido generado desde lunaboutique.mx`;

  const encoded = encodeURIComponent(msg);
  window.open(`${CONFIG.whatsappUrl}?text=${encoded}`, '_blank');
}