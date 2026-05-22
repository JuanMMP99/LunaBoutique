// ========================================
// MODAL DE PRODUCTOS
// ========================================

let currentProduct = null;
let currentQty = 1;
let currentSize = null;

function openModal(product) {
  currentProduct = product;
  currentQty = 1;
  currentSize = null;
  
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalQtySpan = document.getElementById('modalQty');
  const sizeGrid = document.getElementById('sizeGrid');
  const modalOverlay = document.getElementById('modalOverlay');
  
  if (modalImg) modalImg.src = product.imagenUrl;
  if (modalCategory) modalCategory.textContent = product.categoria;
  if (modalTitle) modalTitle.textContent = product.nombre;
  if (modalPrice) modalPrice.textContent = `$${product.precio.toLocaleString('es-MX')} MXN`;
  if (modalQtySpan) modalQtySpan.textContent = '1';
  
  if (sizeGrid) {
    sizeGrid.innerHTML = '';
    product.tallas.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'size-btn';
      btn.textContent = t;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentSize = t;
      });
      sizeGrid.appendChild(btn);
    });
  }
  
  if (modalOverlay) modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initModalEvents() {
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const modalAddBtn = document.getElementById('modalAddBtn');
  
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
  
  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      if (currentQty > 1) { currentQty--; const modalQty = document.getElementById('modalQty'); if (modalQty) modalQty.textContent = currentQty; }
    });
  }
  
  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      currentQty++;
      const modalQty = document.getElementById('modalQty');
      if (modalQty) modalQty.textContent = currentQty;
    });
  }
  
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      if (!currentSize) { showToast('Por favor selecciona una talla'); return; }
      addToCart(currentProduct, currentSize, currentQty);
      closeModal();
      openCart();
    });
  }
}