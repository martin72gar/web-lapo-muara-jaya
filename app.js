// ==========================================
// MENU DATABASE
// ==========================================
const MENU_DATA = [
  // ALA CARTE
  {
    id: 'panggang-alacarte',
    title: 'Babi Panggang Khas Batak',
    category: 'alacarte',
    price: 35000,
    image: '/assets/panggang.jpeg',
    description: 'Daging babi pilihan dipanggang garing renyah khas Batak, gurih dan bisa disajikan dengan saus darah (gota) + sambal atau sambal saja'
  },
  {
    id: 'saksang-alacarte',
    title: 'Babi Saksang Khas Batak',
    category: 'alacarte',
    price: 35000,
    image: '/assets/saksang.jpeg',
    description: 'Daging babi cincang dimasak dengan bumbu rempah Batak lengkap, andaliman wangi, dan kuah gota otentik.'
  },
  {
    id: 'tanggo-alacarte',
    title: 'Babi Tanggo-tanggo',
    category: 'alacarte',
    price: 35000,
    image: '/assets/tanggo-tanggo.jpeg',
    description: 'Potongan daging babi berukuran lebih besar (tanggo-tanggo), dimasak arsik.'
  },
  {
    id: 'ikan-mas-alacarte',
    title: 'Ikan Mas Arsik',
    category: 'alacarte',
    price: 35000,
    image: '/assets/ikan_mas.jpeg',
    description: 'Hidangan adat legendaris Batak. Ikan mas segar dimasak dengan andaliman, kecombrang, asam gelugur, dan lokio (bawang batak).'
  },
  {
    id: 'sop-alacarte',
    title: 'Sop Daging Babi',
    category: 'alacarte',
    price: 30000,
    image: '/assets/sop.jpeg',
    description: 'Sop kaldu babi hangat gurih yang dimasak dengan rempah tradisional, bertabur daun bawang, kentang, dan wortel.'
  },
  {
    id: 'daun-ubi-alacarte',
    title: 'Sayur Daun Ubi Tumbuk',
    category: 'alacarte',
    price: 10000,
    image: '/assets/daun_ubi.jpeg',
    description: 'Sayur daun ubi tumbuk khas Batak dimasak santan gurih dengan buah rimbang (tekokak) dan kecombrang wangi.'
  },
  {
    id: 'sayur-asam-alacarte',
    title: 'Sayur Kuah Segar',
    category: 'alacarte',
    price: 10000,
    image: '/assets/sayur.jpeg',
    description: 'Sayuran kuah segar ala lapo, sebagai hidangan penyeimbang menu daging yang nikmat.'
  },
  {
    id: 'nasi-alacarte',
    title: 'Nasi Putih',
    category: 'minuman',
    price: 7000,
    image: '/assets/nasi.jpeg',
    description: 'Nasi putih hangat yang pulen untuk melengkapi hidangan Lapo Anda.'
  },

  // PAKET LENGKAP
  {
    id: 'paket-panggang',
    title: 'Paket Babi Panggang',
    category: 'paket',
    price: 50000,
    image: '/assets/paket_panggang.jpeg',
    description: 'Nasi Putih + Babi Panggang + Daun Ubi Tumbuk + Sop Kaldu Babi hangat + Sambal Andaliman + Teh Manis.'
  },
  {
    id: 'paket-saksang',
    title: 'Paket Babi Saksang',
    category: 'paket',
    price: 50000,
    image: '/assets/paket_saksang.jpeg',
    description: 'Nasi Putih + Saksang Babi + Daun Ubi Tumbuk + Sop Kaldu Babi hangat + Sambal + Teh Manis.'
  },
  {
    id: 'paket-tanggo',
    title: 'Paket Tanggo-tanggo',
    category: 'paket',
    price: 50000,
    image: '/assets/paket_tanggo-tanggo.jpeg',
    description: 'Nasi Putih + Babi Tanggo-tanggo + Daun Ubi Tumbuk + Sop Kaldu Babi + Sambal Andaliman + Teh Manis.'
  },
  {
    id: 'paket-ikan-mas',
    title: 'Paket Ikan Mas Arsik',
    category: 'paket',
    price: 55000,
    image: '/assets/paket_ikan_mas.jpeg',
    description: 'Nasi Putih + Ikan Mas Arsik khas Batak + Sayur Daun Ubi Tumbuk + Sambal + Teh Manis.'
  },
  {
    id: 'paket-sop-panggang',
    title: 'Paket Sop & Panggang Combo',
    category: 'paket',
    price: 60000,
    image: '/assets/sop-panggang-daun_ubi.jpeg',
    description: 'Nasi Putih + Babi Panggang + Sop Daging Babi hangat + Daun Ubi Tumbuk + Sambal Andaliman + Teh Manis.'
  },
  {
    id: 'paket-sop-ikan-mas',
    title: 'Paket Sop & Ikan Mas Combo',
    category: 'paket',
    price: 65000,
    image: '/assets/sop-ikan_emas-daun_ubi.jpeg',
    description: 'Nasi Putih + Ikan Mas Arsik + Sop Daging Babi hangat + Daun Ubi Tumbuk + Sambal + Teh Manis.'
  },
  {
    id: 'paket-tanggo-sop',
    title: 'Paket Tanggo & Sop Combo',
    category: 'paket',
    price: 60000,
    image: '/assets/tanggo-sop-daun_ubi.jpeg',
    description: 'Nasi Putih + Babi Tanggo-tanggo + Sop Daging Babi hangat + Daun Ubi Tumbuk + Sambal + Teh Manis.'
  },

  // MINUMAN
  {
    id: 'soda-badak',
    title: 'Soda Badak Sarsaparilla',
    category: 'minuman',
    price: 15000,
    image: '/assets/minuman-badak.jpeg',
    description: 'Minuman soda legendaris rasa sarsaparilla khas Siantar, Sumatra Utara. Segar dan melegakan tenggorokan.'
  }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================
let cart = JSON.parse(localStorage.getItem('lapo_cart')) || [];

// ==========================================
// DOM ELEMENTS
// ==========================================
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('nav-links');
const mobileToggle = document.getElementById('mobile-toggle');
const themeToggle = document.getElementById('theme-toggle');
const cartDialog = document.getElementById('cart-dialog');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const startShoppingBtn = document.getElementById('start-shopping-btn');
const heroOrderBtn = document.getElementById('hero-order-btn');
const menuGrid = document.getElementById('menu-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartItemsList = document.getElementById('cart-items-list');
const cartCountBadge = document.getElementById('cart-count');
const checkoutForm = document.getElementById('checkout-form');
const toastContainer = document.getElementById('toast-container');

// Form inputs
const inputName = document.getElementById('input-name');
const inputPhone = document.getElementById('input-phone');
const inputAddress = document.getElementById('input-address');
const inputNotes = document.getElementById('input-notes');

// Summary fields
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryTotal = document.getElementById('summary-total');

// ==========================================
// UTILITIES & HELPERS
// ==========================================
const formatIDR = (num) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num);
};

const getActiveTheme = () => {
  return document.documentElement.dataset.theme
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
};

const updateThemeToggle = () => {
  const isDark = getActiveTheme() === 'dark';
  themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  themeToggle.setAttribute('title', isDark ? 'Mode terang' : 'Mode gelap');
};

const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('lapo_theme', theme);
  updateThemeToggle();
};

// Toast Notifications
const showToast = (message, type = 'success') => {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  toast.innerHTML = `
    <svg class="icon inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);

  // Slide out after 3 seconds
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3000);
};

// ==========================================
// CORE FUNCTIONS
// ==========================================

// Render Menu Cards
const renderMenu = (filter = 'semua') => {
  menuGrid.innerHTML = '';

  const filteredData = filter === 'semua'
    ? MENU_DATA
    : MENU_DATA.filter(item => item.category === filter);

  if (filteredData.length === 0) {
    menuGrid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; color: var(--text-muted);">Menu kategori ini belum tersedia.</p>';
    return;
  }

  filteredData.forEach(item => {
    const card = document.createElement('article');
    card.className = 'menu-card';

    // Check if item is above the fold to adjust loading/fetchpriority
    const isAboveFold = ['paket-panggang', 'panggang-alacarte', 'saksang-alacarte'].includes(item.id);
    const imgLoading = isAboveFold ? 'eager' : 'lazy';

    card.innerHTML = `
      <div class="menu-card-image-wrapper">
        <img class="menu-card-img" src="${item.image}" alt="${item.title}" loading="${imgLoading}" />
        <span class="menu-card-badge">${item.category === 'paket' ? 'Paket' : item.category === 'alacarte' ? 'Ala Carte' : 'Porsi'}</span>
      </div>
      <div class="menu-card-content">
        <h3 class="menu-card-title">${item.title}</h3>
        <p class="menu-card-desc">${item.description}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">${formatIDR(item.price)}</span>
          <button class="add-to-cart-btn btn-add-item" data-id="${item.id}" aria-label="Tambah ${item.title} ke keranjang">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  // Attach event listeners to Add to Cart buttons
  const addButtons = menuGrid.querySelectorAll('.btn-add-item');
  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      addToCart(id);
    });
  });
};

// Render Cart Items
const renderCart = () => {
  // Update item count badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = totalItems;
  cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-message">
        <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="8" cy="21" r="1"></circle>
          <circle cx="19" cy="21" r="1"></circle>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
        </svg>
        <p>Keranjang belanja Anda masih kosong.</p>
        <button class="btn btn-primary" id="start-shopping-btn-modal">Lihat Menu</button>
      </div>
    `;
    checkoutForm.style.display = 'none';

    // Add shopping action inside empty modal
    const startShoppingModal = document.getElementById('start-shopping-btn-modal');
    if (startShoppingModal) {
      startShoppingModal.addEventListener('click', () => {
        cartDialog.close();
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  cartItemsList.innerHTML = '';
  let subtotal = 0;

  cart.forEach(cartItem => {
    const itemData = MENU_DATA.find(item => item.id === cartItem.id);
    if (!itemData) return;

    const itemTotal = itemData.price * cartItem.quantity;
    subtotal += itemTotal;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${itemData.image}" alt="${itemData.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${itemData.title}</h4>
        <span class="cart-item-price">${formatIDR(itemData.price)}</span>
      </div>
      <div class="cart-item-qty-selector">
        <button type="button" class="qty-btn btn-qty-minus" data-id="${cartItem.id}">-</button>
        <span class="qty-val">${cartItem.quantity}</span>
        <button type="button" class="qty-btn btn-qty-plus" data-id="${cartItem.id}">+</button>
      </div>
      <button type="button" class="cart-item-delete btn-delete-item" data-id="${cartItem.id}" aria-label="Hapus item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    `;
    cartItemsList.appendChild(itemEl);
  });

  // Calculate display sums
  summarySubtotal.textContent = formatIDR(subtotal);
  summaryTotal.textContent = formatIDR(subtotal);
  checkoutForm.style.display = 'block';

  // Attach qty event listeners
  cartItemsList.querySelectorAll('.btn-qty-minus').forEach(btn => {
    btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-id'), -1));
  });
  cartItemsList.querySelectorAll('.btn-qty-plus').forEach(btn => {
    btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-id'), 1));
  });
  cartItemsList.querySelectorAll('.btn-delete-item').forEach(btn => {
    btn.addEventListener('click', () => deleteCartItem(btn.getAttribute('data-id')));
  });
};

// Add to Cart
const addToCart = (id) => {
  const existingItem = cart.find(item => item.id === id);
  const menuItem = MENU_DATA.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(`Berhasil menambahkan ${menuItem.title} ke keranjang!`);
};

// Update Quantity
const updateQuantity = (id, change) => {
  const cartItem = cart.find(item => item.id === id);
  if (!cartItem) return;

  cartItem.quantity += change;
  if (cartItem.quantity <= 0) {
    deleteCartItem(id);
  } else {
    saveCart();
    renderCart();
  }
};

// Delete Item
const deleteCartItem = (id) => {
  const menuItem = MENU_DATA.find(item => item.id === id);
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast(`Menghapus ${menuItem.title} dari keranjang.`, 'info');
};

// Save cart to local storage
const saveCart = () => {
  localStorage.setItem('lapo_cart', JSON.stringify(cart));
};

// ==========================================
// ORDER FORM SUBMISSION (WHATSAPP PREFILL)
// ==========================================
const handleCheckout = (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    showToast('Keranjang Anda kosong!', 'error');
    return;
  }

  const name = inputName.value.trim();
  const phone = inputPhone.value.trim();
  const address = inputAddress.value.trim();
  const notes = inputNotes.value.trim();
  const selectedCS = document.querySelector('input[name="cs-number"]:checked').value;

  if (!name || !phone || !address) {
    showToast('Harap isi nama, telepon, dan alamat Anda!', 'error');
    return;
  }

  // Format WA Message
  let message = `*PESANAN BARU - LAPO MUARA JAYA*\n`;
  message += `===============================\n\n`;
  message += `*Penerima:* ${name}\n`;
  message += `*No. HP/WA:* ${phone}\n`;
  message += `*Alamat Kirim:* ${address}\n`;

  if (notes) {
    message += `*Catatan:* ${notes}\n`;
  }
  message += `\n*Detail Pesanan:*\n`;

  let subtotal = 0;
  cart.forEach(cartItem => {
    const itemData = MENU_DATA.find(item => item.id === cartItem.id);
    if (!itemData) return;

    const priceSum = itemData.price * cartItem.quantity;
    subtotal += priceSum;
    message += `- ${cartItem.quantity}x ${itemData.title} (${formatIDR(itemData.price)}) = ${formatIDR(priceSum)}\n`;
  });

  message += `\n-------------------------------\n`;
  message += `*Subtotal:* ${formatIDR(subtotal)}\n`;
  message += `*Ongkos Kirim:* (Dihitung oleh CS berdasarkan jarak)\n`;
  message += `*Total Estimasi:* *${formatIDR(subtotal)}*\n`;
  message += `===============================\n\n`;
  message += `Mohon segera konfirmasi pesanan dan estimasi waktu pengiriman. Terima kasih!`;

  // Encode message
  const encodedText = encodeURIComponent(message);

  // Clean phone number from user selected CS (usually start with '08...', map to '628...')
  let targetCS = selectedCS;
  if (targetCS.startsWith('0')) {
    targetCS = '62' + targetCS.slice(1);
  }

  const waURL = `https://wa.me/${targetCS}?text=${encodedText}`;

  // Redirect to WhatsApp
  window.open(waURL, '_blank');

  // Clear Cart
  cart = [];
  saveCart();
  renderCart();
  checkoutForm.reset();
  cartDialog.close();

  showToast('Pesanan dikirim! Mengalihkan ke WhatsApp...', 'success');
};

// ==========================================
// SCROLL & UI EFFECTS
// ==========================================

// Scroll spy logic to highlight active link
const scrollSpy = () => {
  const sections = document.querySelectorAll('section');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      const id = section.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
      }
    }
  });

  // Sticky Navbar class additions
  if (window.scrollY > 50) {
    document.body.classList.add('scroll-scrolled');
  } else {
    document.body.classList.remove('scroll-scrolled');
  }
};

// ==========================================
// EVENT LISTENERS
// ==========================================

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('semua');
  renderCart();
  updateThemeToggle();

  themeToggle.addEventListener('click', () => {
    setTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateThemeToggle);

  // Mobile Nav Toggle
  mobileToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when link is clicked (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Tab buttons filtering
  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      const category = button.getAttribute('data-category');
      renderMenu(category);
    });
  });

  // Open Cart Modal
  openCartBtn.addEventListener('click', () => {
    cartDialog.showModal();
  });

  // Close Cart Modal
  closeCartBtn.addEventListener('click', () => {
    cartDialog.close();
  });

  // Light dismiss on backdrop tap (progressive enhancement check)
  cartDialog.addEventListener('click', (e) => {
    if (e.target === cartDialog) {
      cartDialog.close();
    }
  });

  // Start Shopping inside modal if empty
  startShoppingBtn.addEventListener('click', () => {
    cartDialog.close();
  });

  // Hero Buttons order
  heroOrderBtn.addEventListener('click', () => {
    cartDialog.showModal();
  });

  // Scroll events
  window.addEventListener('scroll', scrollSpy);

  // Checkout Submit
  checkoutForm.addEventListener('submit', handleCheckout);
});
