/* ===================================================
   GOODS GRID — JavaScript
   =================================================== */

// ==========================================
// PRODUCT DATA — Easy to edit/add products!
// ==========================================
const products = [
  {
    id: 1,
    name: "Premium Non-Stick Frying Pan",
    category: "kitchen",
    price: 449,
    mrp: 999,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 2,
    name: "Stainless Steel Water Bottle (1L)",
    category: "kitchen",
    price: 299,
    mrp: 699,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 3,
    name: "Electric Kettle 1.8L — Auto Shut Off",
    category: "appliances",
    price: 599,
    mrp: 1299,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 4,
    name: "Decorative Woven Storage Basket Set",
    category: "home-decor",
    price: 399,
    mrp: 899,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 5,
    name: "Microfiber Cleaning Cloth Set (5 pcs)",
    category: "cleaning",
    price: 199,
    mrp: 499,
    image: "",
    featured: false,
    meeshoLink: "#"
  },
  {
    id: 6,
    name: "Cotton Bedsheet with 2 Pillow Covers",
    category: "bedding",
    price: 549,
    mrp: 1299,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 7,
    name: "3-Tier Kitchen Storage Rack",
    category: "organizers",
    price: 649,
    mrp: 1499,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 8,
    name: "Digital Alarm Clock with LED Display",
    category: "appliances",
    price: 349,
    mrp: 799,
    image: "",
    featured: false,
    meeshoLink: "#"
  },
  {
    id: 9,
    name: "Scented Pillar Candle Set (3 pcs)",
    category: "home-decor",
    price: 279,
    mrp: 599,
    image: "",
    featured: false,
    meeshoLink: "#"
  },
  {
    id: 10,
    name: "Multipurpose Spray Bottle Set (3 pcs)",
    category: "cleaning",
    price: 149,
    mrp: 349,
    image: "",
    featured: false,
    meeshoLink: "#"
  },
  {
    id: 11,
    name: "Silicone Cooking Utensils Set (6 pcs)",
    category: "kitchen",
    price: 499,
    mrp: 1199,
    image: "",
    featured: true,
    meeshoLink: "#"
  },
  {
    id: 12,
    name: "Robot Vacuum Cleaner — Smart Navigation",
    category: "appliances",
    price: 2499,
    mrp: 5999,
    image: "",
    featured: true,
    meeshoLink: "#"
  }
];

// ==========================================
// PLACEHOLDER IMAGES (gradients for products without images)
// ==========================================
const categoryColors = {
  kitchen: ['#FF6B35', '#F7C59F'],
  'home-decor': ['#6B4226', '#D4A574'],
  cleaning: ['#2EC4B6', '#CBF3F0'],
  appliances: ['#4A4E69', '#9A8C98'],
  bedding: ['#DABFFF', '#907AD6'],
  organizers: ['#F4845F', '#F79D65']
};

const categoryIcons = {
  kitchen: '🍳',
  'home-decor': '🏠',
  cleaning: '🧹',
  appliances: '⚡',
  bedding: '🛏️',
  organizers: '📦'
};

function getPlaceholderStyle(category) {
  const colors = categoryColors[category] || ['#D4912B', '#E8A840'];
  return `background: linear-gradient(135deg, ${colors[0]}, ${colors[1]}); display:flex; align-items:center; justify-content:center; font-size:3rem;`;
}

// ==========================================
// RENDER PRODUCT CARD
// ==========================================
function renderProductCard(product) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const imageContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<div style="${getPlaceholderStyle(product.category)}">${categoryIcons[product.category] || '🛍️'}</div>`;

  return `
    <div class="product-card scale-in" data-category="${product.category}">
      <div class="product-image">
        ${imageContent}
        ${discount > 0 ? `<span class="product-badge">${discount}% OFF</span>` : ''}
        <button class="product-wishlist" aria-label="Add to wishlist">♡</button>
      </div>
      <div class="product-info">
        <div class="product-category-tag">${product.category.replace('-', ' ')}</div>
        <h3>${product.name}</h3>
        <div class="product-price">
          <span class="current">₹${product.price.toLocaleString('en-IN')}</span>
          ${product.mrp > product.price ? `<span class="original">₹${product.mrp.toLocaleString('en-IN')}</span>` : ''}
          ${discount > 0 ? `<span class="discount">${discount}% off</span>` : ''}
        </div>
        <div class="product-actions">
          <a href="${product.meeshoLink}" class="btn-product btn-product-primary" target="_blank" rel="noopener">
            View on Meesho
          </a>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// RENDER FEATURED PRODUCTS (index.html)
// ==========================================
function renderFeaturedProducts() {
  const grid = document.getElementById('featuredProductsGrid');
  if (!grid) return;

  const featured = products.filter(p => p.featured).slice(0, 8);
  grid.innerHTML = featured.map(renderProductCard).join('');
  initScrollAnimations();
}

// ==========================================
// RENDER ALL PRODUCTS (products.html)
// ==========================================
function renderAllProducts(filteredProducts = null) {
  const grid = document.getElementById('allProductsGrid');
  if (!grid) return;

  const list = filteredProducts || products;
  const countEl = document.getElementById('productsCount');

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="no-products" style="grid-column: 1/-1;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <h3>No products found</h3>
        <p>Try adjusting your search or filter</p>
      </div>
    `;
    if (countEl) countEl.innerHTML = `Showing <span>0</span> products`;
    return;
  }

  grid.innerHTML = list.map(renderProductCard).join('');
  if (countEl) countEl.innerHTML = `Showing <span>${list.length}</span> products`;
  initScrollAnimations();
}

// ==========================================
// PRODUCT FILTERING & SEARCH
// ==========================================
function setupFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');
  if (!filterButtons.length) return;

  let activeCategory = 'all';

  // Check URL params for category
  const urlParams = new URLSearchParams(window.location.search);
  const urlCategory = urlParams.get('category');
  if (urlCategory) {
    activeCategory = urlCategory;
    filterButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === urlCategory);
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters(activeCategory, searchInput ? searchInput.value : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      applyFilters(activeCategory, e.target.value);
    });
  }

  // Initial render
  applyFilters(activeCategory, '');
}

function applyFilters(category, search) {
  let filtered = products;

  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (search.trim()) {
    const q = search.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  renderAllProducts(filtered);
}

// ==========================================
// NAVBAR — Sticky glass effect on scroll
// ==========================================
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ==========================================
// MOBILE NAV TOGGLE
// ==========================================
function setupMobileNav() {
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ==========================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ==========================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

// ==========================================
// WISHLIST TOGGLE
// ==========================================
function setupWishlistButtons() {
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('product-wishlist')) {
      e.preventDefault();
      const btn = e.target;
      if (btn.textContent.trim() === '♡') {
        btn.textContent = '♥';
        btn.style.color = '#E74C3C';
      } else {
        btn.textContent = '♡';
        btn.style.color = '';
      }
    }
  });
}

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  setupNavbar();
  setupMobileNav();
  renderFeaturedProducts();
  setupFilters();
  setupWishlistButtons();
  initScrollAnimations();
});
