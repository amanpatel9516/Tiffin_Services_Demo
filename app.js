// ==================== GLOBAL APP STATE ====================
let currentDemoMode = 'restaurant'; // restaurant, takeaway, tiffin
let currentView = 'customer'; // customer, owner
let activeDashboardTab = 1;
let cart = [];
let currentCategoryFilter = 'all';
let isVegFilterActive = false;
let currentSelectedModalDish = null;

// Mock customer data array (CRM)
let crmDatabase = [
  { id: 101, name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.sharma@gmail.com', favDish: 'Butter Chicken', totalOrders: 14, totalVal: 6150 },
  { id: 102, name: 'Priya Patel', phone: '+91 99887 76655', email: 'priya.patel@yahoo.com', favDish: 'Dal Makhani', totalOrders: 9, totalVal: 3420 },
  { id: 103, name: 'Aman Verma', phone: '+91 88776 65544', email: 'aman.verma@gmail.com', favDish: 'Veg Thali', totalOrders: 21, totalVal: 9240 },
  { id: 104, name: 'Riya Sen', phone: '+91 77665 54433', email: 'riya.sen@outlook.com', favDish: 'Chocolate Brownie', totalOrders: 5, totalVal: 1890 },
  { id: 105, name: 'Siddharth Roy', phone: '+91 91234 56789', email: 'siddharth@gmail.com', favDish: 'Paneer Lababdar', totalOrders: 11, totalVal: 4830 }
];

// Kitchen/Staff Active Service Queue
let kitchenTickets = [
  { id: 'TX-492', time: '5m ago', type: 'Dine-In', table: 'Table 02', name: 'Siddharth Roy', items: '1x Paneer Tikka, 2x Butter Roti', qty: '3 Items', status: 'new' },
  { id: 'TX-491', time: '12m ago', type: 'Delivery', table: '-', name: 'Nisha Gupta', items: '2x Veg Thali, 1x Dal Makhani', qty: '3 Items', status: 'preparing' },
  { id: 'TX-490', time: '18m ago', type: 'Takeaway', table: '-', name: 'Kunal Sen', items: '1x Chicken Biryani, 1x Chocolate Brownie', qty: '2 Items', status: 'ready' }
];

// Today's aggregate KPIs (mock counters)
let kpis = {
  orders: 42,
  revenue: 18450,
  reservations: 12,
  whatsappOrders: 19
};

// Menu Database
const menuItems = [
  { id: 1, name: 'Butter Chicken', category: 'Main Course', price: 349, rating: '4.8', desc: 'Creamy slow-cooked chicken chunks marinated in yogurt, spices, and a rich buttery tomato-cashew curry paste.', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400', ingredients: 'Premium chicken chunks, pure butter, tomato reduction, cashew cream, Kasoori Methi.', calories: 510, preptime: 20, isVeg: false, badge: 'best-seller' },
  { id: 2, name: 'Paneer Lababdar', category: 'Main Course', price: 299, rating: '4.7', desc: 'Cottage cheese cubes tossed in rich tomato-onion onion sauce topped with fresh cream, ginger juliennes and capsicum.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400', ingredients: 'Fresh cottage cheese, cream, tomato, onion gravy, capsicum spices.', calories: 420, preptime: 18, isVeg: true, badge: 'chef-special' },
  { id: 3, name: 'Dal Makhani', category: 'Main Course', price: 249, rating: '4.9', desc: 'Black lentils slow cooked overnight on clay oven, enriched with heavy butter and fresh churned cream.', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400', ingredients: 'Black lentils, kidney beans, fresh cream, rich white butter, secret spices.', calories: 380, preptime: 25, isVeg: true, badge: 'popular' },
  { id: 4, name: 'Veg Special Thali', category: 'Main Course', price: 329, rating: '4.8', desc: 'A complete dynamic meal box containing Paneer Curry, Dal Makhani, Mix Veg, Pulao Rice, Roti, Salad, Raita, and sweet Gulab Jamun.', img: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=400', ingredients: 'Assorted seasonal vegetables, dairy products, basmati rice, wheat roti, cottage cheese.', calories: 750, preptime: 15, isVeg: true, badge: 'best-seller' },
  { id: 5, name: 'Premium Chicken Biryani', category: 'Rice', price: 319, rating: '4.9', desc: 'Aromatic long grain Basmati rice layered with succulent spiced chicken chunks and caramelised onions, cooked on dum.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400', ingredients: 'Basmati rice, chicken thighs, yogurt marinade, saffron strands, rose water, mint leaves.', calories: 680, preptime: 22, isVeg: false, badge: 'chef-special' },
  { id: 6, name: 'Paneer Tikka Starter', category: 'Starters', price: 279, rating: '4.6', desc: 'Plump cottage cheese cubes marinated in spiced yogurt skewered with bell peppers and baked in open clay tandoor oven.', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=400', ingredients: 'Paneer cubes, bell peppers, hung curd marinade, tandoori spices, lemon.', calories: 290, preptime: 15, isVeg: true, badge: 'popular' },
  { id: 7, name: 'Butter Garlic Naan', category: 'Breads', price: 59, rating: '4.8', desc: 'Flaky leavened flatbread topped with chopped garlic cloves and fresh cilantro, generously brushed with butter.', img: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=400', ingredients: 'Refined wheat flour, active yeast, chopped garlic, fresh coriander, butter glaze.', calories: 180, preptime: 8, isVeg: true, badge: 'none' },
  { id: 8, name: 'Fudge Chocolate Brownie', category: 'Desserts', price: 179, rating: '4.9', desc: 'Warm fudge brownie loaded with rich chocolate chunks, served with a splash of hot chocolate syrup wrapper.', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400', ingredients: 'Cocoa solids, dark chocolate chips, wheat, sugar, dairy fat, walnuts.', calories: 350, preptime: 10, isVeg: true, badge: 'popular' },
  { id: 9, name: 'Dahi Ke Sholay', category: 'Starters', price: 239, rating: '4.7', desc: 'Crispy deep-fried bread rolls stuffed with flavored creamy hung curd, bell peppers, and fresh coriander leaves.', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400', ingredients: 'Hung yogurt, bread slices, capsicum spices, frying oil.', calories: 240, preptime: 12, isVeg: true, badge: 'none' },
  { id: 10, name: 'Chili Garlic Noodles', category: 'Chinese', price: 229, rating: '4.5', desc: 'Wok-tossed noodles flavored with dry red chilies, burnt garlic cloves, crunchy spring onions, and spicy soy sauce.', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400', ingredients: 'Noodles, garlic cloves, red chili paste, soy sauce, spring greens.', calories: 310, preptime: 15, isVeg: true, badge: 'none' },
  { id: 11, name: 'Masala Butter Dosa', category: 'South Indian', price: 189, rating: '4.8', desc: 'Crispy rice crepe smeared with gun powder masala and butter, stuffed with tempered spiced potato smash.', img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400', ingredients: 'Rice batter, potato mash, mustard tempering, ghee butter, curry leaves.', calories: 280, preptime: 10, isVeg: true, badge: 'popular' },
  { id: 12, name: 'Virgin Mojito Crush', category: 'Drinks', price: 119, rating: '4.6', desc: 'Sparkling refreshing beverage muddling sweet lime syrup, mint leaves, sprite soda, and crushed ice.', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400', ingredients: 'Lime syrup, mint leaves, sprite soda, crushed ice blocks.', calories: 120, preptime: 5, isVeg: true, badge: 'none' }
];

// Popular Categories Metadata
const categoriesList = [
  { name: 'North Indian', icon: '🍲' },
  { name: 'Chinese', icon: '🍜' },
  { name: 'South Indian', icon: '🥞' },
  { name: 'Biryani', icon: '🍛' },
  { name: 'Starters', icon: '🍢' },
  { name: 'Breads', icon: '🫓' },
  { name: 'Desserts', icon: '🍰' },
  { name: 'Drinks', icon: '🍹' }
];

// Ambience Gallery Grid Data
const galleryPhotos = [
  { category: 'interior', title: 'Luxury Dining Hall', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=500' },
  { category: 'food', title: 'Premium Plating Tandoor', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500' },
  { category: 'interior', title: 'Cozy Private Cabana', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=500' },
  { category: 'kitchen', title: 'Hygienic Modern Kitchen', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=500' },
  { category: 'food', title: 'Exquisite Plating Desserts', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=500' },
  { category: 'kitchen', title: 'Our Head Chefs Hard at Work', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=500' },
  { category: 'interior', title: 'Outdoor Balcony Seating', img: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=500' },
  { category: 'food', title: 'Traditional Indian Feast Platter', img: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500' }
];

// ==================== APP INITIALIZATION ====================
window.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Render Dynamic Cards
  renderCategories();
  renderMenu();
  renderGallery();
  
  // Setup CRM lists
  renderCRMDatabase();
  renderKitchenQueue();
  
  // Run Social Proof Notification trigger loop
  startSocialProofToasts();
  
  // Setup first-order lead generation popup timer (show after 8 seconds)
  setTimeout(() => {
    // Only show if lead popup hasn't been submitted yet this session
    if (!localStorage.getItem('leadSubmitted')) {
      openLeadPopup();
    }
  }, 8000);

  // Set default values in calculator
  recalculateSavings();

  // Draw Dashboard charts
  setTimeout(() => {
    drawCanvasCharts();
  }, 1000);

  // Trigger onboarding tour if not completed before
  setTimeout(() => {
    if (!localStorage.getItem('tourCompleted')) {
      startDemoTour();
    }
  }, 1800);

  // Setup scroll listener for navigation highlighting
  window.addEventListener('scroll', handleScrollHighlight);
  
  // Prepopulate a mock booking in the profile for realistic initial state
  const rbContainer = document.getElementById('account-recent-bookings-container');
  if (rbContainer) {
    rbContainer.innerHTML = `
      <div class="recent-order-card" style="border-left: 4px solid var(--accent);">
        <div class="ro-header">
          <span>BOOKING #RES-4820</span>
          <span class="ro-status" style="color:var(--accent);">Completed</span>
        </div>
        <div class="ro-items">Table for 2 Guests</div>
        <div class="ro-price">2026-06-08 at 07:30 PM • Candlelight setup</div>
      </div>
    `;
  }

  // Initialize mobile review carousel sliding & swipe detection
  startMobileReviewAutoSlide();
  setupReviewSwipeDetect();
});

// ==================== NAVIGATION & TOGGLES ====================
function setView(view) {
  currentView = view;
  
  // Update view containers
  document.getElementById('customer-view').classList.remove('active');
  document.getElementById('owner-view').classList.remove('active');
  
  // Update view toggle headers
  document.getElementById('btn-view-customer').classList.remove('active');
  document.getElementById('btn-view-owner').classList.remove('active');
  
  if (view === 'customer') {
    document.getElementById('customer-view').classList.add('active');
    document.getElementById('btn-view-customer').classList.add('active');
  } else {
    document.getElementById('owner-view').classList.add('active');
    document.getElementById('btn-view-owner').classList.add('active');
    
    // Redraw charts when owner dashboard opens to trigger animation
    setTimeout(() => {
      drawCanvasCharts();
    }, 100);
  }
}

function setDemoMode(mode) {
  currentDemoMode = mode;
  
  // Update mode selector buttons UI
  document.getElementById('btn-mode-restaurant').classList.remove('active');
  document.getElementById('btn-mode-takeaway').classList.remove('active');
  document.getElementById('btn-mode-tiffin').classList.remove('active');
  
  document.getElementById(`btn-mode-${mode}`).classList.add('active');
  
  // Adapt site copy and layouts
  const heroBadge = document.getElementById('hero-mini-badge');
  const heroHeadline = document.getElementById('hero-headline');
  const heroSubheadline = document.getElementById('hero-subheadline');
  const heroImg = document.getElementById('hero-image');
  
  const specialsHeading = document.getElementById('specials-heading');
  const specialsSubtitle = document.getElementById('specials-mini-subtitle');
  const specialsDesc = document.getElementById('specials-desc');
  const specialsGrid = document.getElementById('todays-specials-grid');
  const tiffinGrid = document.getElementById('tiffin-plans-grid');
  
  // Toggle dine-in navigation links and elements
  const dineInElements = document.querySelectorAll('.nav-dine-only');
  const tiffinElements = document.querySelectorAll('.nav-tiffin-only');
  
  if (mode === 'restaurant') {
    // Show dine-in specs, hide tiffin specs
    dineInElements.forEach(el => el.style.display = '');
    tiffinElements.forEach(el => el.style.display = 'none');
    
    heroBadge.innerText = "Premium Dine-In Experience";
    heroHeadline.innerHTML = `Fresh Delicious Food <br>Delivered To Your <span class="highlight">Doorstep</span>`;
    heroSubheadline.innerText = "Order your favorite meals, reserve tables, and enjoy restaurant-quality food at home. Fresh ingredients, hygienic kitchen, and lightning-fast direct delivery.";
    heroImg.src = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600";
    
    specialsHeading.innerHTML = `Today's <span class="highlight">Exquisite</span> Specials`;
    specialsSubtitle.innerText = "Chef's Signature";
    specialsDesc.innerText = "Indulge in our most recommended items, freshly prepared daily by our head chefs.";
    
    specialsGrid.style.display = '';
    tiffinGrid.style.display = 'none';
    
  } else if (mode === 'takeaway') {
    // Hide dine-in elements, hide tiffin specs
    dineInElements.forEach(el => el.style.display = 'none');
    tiffinElements.forEach(el => el.style.display = 'none');
    
    heroBadge.innerText = "Hygienic Direct Delivery";
    heroHeadline.innerHTML = `Craving Hot Food? <br>Order Direct & <span class="highlight">Save Big</span>`;
    heroSubheadline.innerText = "Zero commission markup. Direct ordering on WhatsApp or credit card with free shipping in 20 minutes right to your door.";
    heroImg.src = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600";
    
    specialsHeading.innerHTML = `Today's <span class="highlight">Hot</span> Deals`;
    specialsSubtitle.innerText = "Fast Delivery Items";
    specialsDesc.innerText = "Guaranteed piping hot delivery within 20 minutes or your meal is completely free.";
    
    specialsGrid.style.display = '';
    tiffinGrid.style.display = 'none';
    
  } else if (mode === 'tiffin') {
    // Hide dine-in, show tiffin subscription navigation
    dineInElements.forEach(el => el.style.display = 'none');
    tiffinElements.forEach(el => el.style.display = '');
    
    heroBadge.innerText = "Daily Tiffin Subscriptions";
    heroHeadline.innerHTML = `Healthy Homestyle <br>Tiffin Meals <span class="highlight">Daily</span>`;
    heroSubheadline.innerText = "Tired of cooking daily? Subscribe to our monthly hot tiffin plans. Nutritionist certified home-cooked lunch and dinner packages delivered fresh.";
    heroImg.src = "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600";
    
    specialsHeading.innerHTML = `Explore Our <span class="highlight">Monthly</span> Subscription Plans`;
    specialsSubtitle.innerText = "Tiffin Packages";
    specialsDesc.innerText = "Choose a plan that fits your family's size and calorie preferences. Pause or resume packages easily via WhatsApp.";
    
    specialsGrid.style.display = 'none';
    tiffinGrid.style.display = '';
  }
  
  // Re-render menu to display correct layout
  renderMenu();
}

function switchDashboardTab(tabNum) {
  activeDashboardTab = tabNum;
  
  // Reset tabs
  for (let i = 1; i <= 6; i++) {
    document.getElementById(`db-nav-tab${i}`).classList.remove('active');
    document.getElementById(`db-pane-${i}`).classList.remove('active');
  }
  
  // Set selected active
  document.getElementById(`db-nav-tab${tabNum}`).classList.add('active');
  document.getElementById(`db-pane-${tabNum}`).classList.add('active');
  
  if (tabNum === 1) {
    // Redraw charts
    setTimeout(() => {
      drawCanvasCharts();
    }, 50);
  }
}

// ==================== RENDERING COMPONENT CARDS ====================
function renderCategories() {
  const container = document.querySelector('.category-container');
  if (!container) return;
  container.innerHTML = '';
  
  categoriesList.forEach((cat, idx) => {
    const activeClass = (idx === 0 && currentCategoryFilter === 'all') ? 'active' : '';
    container.innerHTML += `
      <div class="category-card ${activeClass}" id="cat-card-${cat.name}" onclick="filterMenuCategory('${cat.name}')">
        <div class="category-img-box">${cat.icon}</div>
        <h4>${cat.name}</h4>
      </div>
    `;
  });
}

function renderMenu() {
  const specialsGrid = document.getElementById('todays-specials-grid');
  const fullMenuGrid = document.getElementById('full-menu-grid');
  
  if (!specialsGrid || !fullMenuGrid) return;
  
  specialsGrid.innerHTML = '';
  fullMenuGrid.innerHTML = '';
  
  // Today's Specials: Filter items with badges (first 4 items)
  const specials = menuItems.filter(item => item.badge !== 'none').slice(0, 4);
  specials.forEach(dish => {
    specialsGrid.innerHTML += renderDishCardHTML(dish, true);
  });
  
  // Full Menu grid: Apply current category search & filters
  let filtered = menuItems;
  
  if (currentCategoryFilter !== 'all') {
    filtered = filtered.filter(item => item.category === currentCategoryFilter);
  }
  
  if (isVegFilterActive) {
    filtered = filtered.filter(item => item.isVeg === true);
  }
  
  const searchVal = document.getElementById('menu-search-input')?.value.toLowerCase() || '';
  if (searchVal.trim() !== '') {
    filtered = filtered.filter(item => item.name.toLowerCase().includes(searchVal) || item.desc.toLowerCase().includes(searchVal));
  }
  
  if (filtered.length === 0) {
    fullMenuGrid.innerHTML = `
      <div style="grid-column: span 4; text-align: center; padding: 40px; color: var(--text-muted);">
        <i data-lucide="info" style="width:36px; height:36px; margin-bottom:12px; color:var(--accent);"></i>
        <p>No dishes found matching your query filters. Try a different category or search term.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }
  
  filtered.forEach(dish => {
    fullMenuGrid.innerHTML += renderDishCardHTML(dish, false);
  });
  
  // Re-generate icons
  lucide.createIcons();
}

function renderDishCardHTML(dish, isSpecial) {
  const badgeHTML = dish.badge !== 'none' 
    ? `<span class="dish-badge ${dish.badge}">${dish.badge.replace('-', ' ')}</span>`
    : '';
    
  const dietClass = dish.isVeg ? 'veg' : 'non-veg';
  const priceDisplay = `₹${dish.price}`;
  
  return `
    <div class="dish-card">
      <div class="dish-img-container">
        <img src="${dish.img}" alt="${dish.name}">
        <div class="dish-badges">${badgeHTML}</div>
        <div class="dish-diet-type">
          <div class="diet-border ${dietClass}">
            <span class="diet-dot"></span>
          </div>
        </div>
      </div>
      
      <div class="dish-info">
        <div class="dish-header-row">
          <h4 class="dish-title">${dish.name}</h4>
          <span class="dish-rating">${dish.rating} ★</span>
        </div>
        <p class="dish-desc">${dish.desc}</p>
        
        <div class="dish-footer">
          <div class="dish-price-row">
            <span class="dish-price">${priceDisplay}</span>
            <button class="dish-detail-link" onclick="openProductModal(${dish.id})">
              Details <i data-lucide="chevron-right" style="width:14px; height:14px;"></i>
            </button>
          </div>
          
          <div class="dish-actions">
            <button class="btn-card-order whatsapp" onclick="triggerDirectWhatsAppDish(${dish.id})">
              <i data-lucide="message-square"></i> WhatsApp
            </button>
            <button class="btn-card-order cart" onclick="addDishToCartDirect(${dish.id})">
              <i data-lucide="shopping-cart"></i> Add Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid-element');
  if (!grid) return;
  
  grid.innerHTML = '';
  galleryPhotos.forEach(photo => {
    grid.innerHTML += `
      <div class="gallery-item" data-category="${photo.category}">
        <img src="${photo.img}" alt="${photo.title}">
        <div class="gallery-overlay">
          <div class="gallery-info">
            <h4>${photo.title}</h4>
            <p>${photo.category.toUpperCase()}</p>
          </div>
        </div>
      </div>
    `;
  });
}

// ==================== FILTER & SEARCH SYSTEMS ====================
function filterMenuCategory(category) {
  currentCategoryFilter = category;
  
  // Update active status on buttons
  const catCards = document.querySelectorAll('.category-card');
  catCards.forEach(card => {
    card.classList.remove('active');
  });
  
  const selectedCard = document.getElementById(`cat-card-${category}`);
  if (selectedCard) {
    selectedCard.classList.add('active');
  }
  
  // Reset navigation tabs filter states
  const filterBtns = ['all', 'starters', 'main', 'breads', 'rice', 'desserts'];
  filterBtns.forEach(btn => {
    const el = document.getElementById(`btn-filter-${btn}`);
    if (el) el.classList.remove('active');
  });
  
  let tabId = 'all';
  if (category === 'Starters') tabId = 'starters';
  else if (category === 'Main Course') tabId = 'main';
  else if (category === 'Breads') tabId = 'breads';
  else if (category === 'Rice') tabId = 'rice';
  else if (category === 'Desserts') tabId = 'desserts';
  
  const tabEl = document.getElementById(`btn-filter-${tabId}`);
  if (tabEl) tabEl.classList.add('active');
  
  renderMenu();
}

function toggleVegDietFilter() {
  isVegFilterActive = !isVegFilterActive;
  
  const vegBtn = document.getElementById('btn-filter-veg');
  if (vegBtn) {
    if (isVegFilterActive) {
      vegBtn.classList.add('active');
    } else {
      vegBtn.classList.remove('active');
    }
  }
  
  renderMenu();
}

function handleMenuSearch() {
  renderMenu();
}

function filterGallery(category) {
  // Update gallery tabs
  const btns = ['all', 'interior', 'food', 'kitchen'];
  btns.forEach(btn => {
    document.getElementById(`btn-gallery-${btn}`).classList.remove('active');
  });
  document.getElementById(`btn-gallery-${category}`).classList.add('active');
  
  // Filter photos
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    const itemCat = item.getAttribute('data-category');
    if (category === 'all' || itemCat === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// ==================== PRODUCT MODAL DIALOG ====================
function openProductModal(dishId) {
  const dish = menuItems.find(item => item.id === dishId);
  if (!dish) return;
  
  currentSelectedModalDish = {
    dish: dish,
    quantity: 1,
    basePrice: dish.price,
    totalPrice: dish.price
  };
  
  // Fill modal content
  document.getElementById('modal-dish-img').src = dish.img;
  document.getElementById('modal-dish-name').innerText = dish.name;
  document.getElementById('modal-dish-rating').innerText = `${dish.rating} ★`;
  document.getElementById('modal-dish-calories').innerText = `${dish.calories} kcal`;
  document.getElementById('modal-dish-preptime').innerText = `${dish.preptime} mins prep`;
  document.getElementById('modal-dish-desc').innerText = dish.desc;
  document.getElementById('modal-dish-ingredients').innerText = dish.ingredients;
  
  // Set Diet type
  const dietDot = document.getElementById('modal-dish-diet-dot');
  const dietText = document.getElementById('modal-dish-diet-text');
  
  if (dish.isVeg) {
    dietDot.className = 'veg-indicator-dot veg';
    dietText.innerText = 'Veg';
  } else {
    dietDot.className = 'veg-indicator-dot non-veg';
    dietText.innerText = 'Non-Veg';
  }
  
  // Reset checkboxes
  const checkboxes = document.querySelectorAll('input[name="addon"]');
  checkboxes.forEach(cb => cb.checked = false);
  
  // Reset Qty
  document.getElementById('modal-qty-counter').innerText = '1';
  document.getElementById('modal-total-price-label').innerText = `₹${dish.price}`;
  
  // Show Modal
  document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
  currentSelectedModalDish = null;
}

function changeModalQty(val) {
  if (!currentSelectedModalDish) return;
  
  let newQty = currentSelectedModalDish.quantity + val;
  if (newQty < 1) newQty = 1;
  
  currentSelectedModalDish.quantity = newQty;
  document.getElementById('modal-qty-counter').innerText = newQty;
  
  updateModalPrice();
}

function updateModalPrice() {
  if (!currentSelectedModalDish) return;
  
  let singleItemPrice = currentSelectedModalDish.basePrice;
  
  // Add-ons value calculation
  const checkboxes = document.querySelectorAll('input[name="addon"]:checked');
  checkboxes.forEach(cb => {
    singleItemPrice += parseFloat(cb.getAttribute('data-price'));
  });
  
  const total = singleItemPrice * currentSelectedModalDish.quantity;
  currentSelectedModalDish.totalPrice = total;
  
  document.getElementById('modal-total-price-label').innerText = `₹${total}`;
}

function addProductToCartFromModal() {
  if (!currentSelectedModalDish) return;
  
  // Gather customization addons
  const addons = [];
  const checkboxes = document.querySelectorAll('input[name="addon"]:checked');
  checkboxes.forEach(cb => {
    addons.push(cb.value.replace('-', ' '));
  });
  
  const dish = currentSelectedModalDish.dish;
  const qty = currentSelectedModalDish.quantity;
  const finalSinglePrice = currentSelectedModalDish.totalPrice / qty;
  
  // Add item to cart state
  pushItemToCartState(dish.id, dish.name, qty, finalSinglePrice, dish.img, addons);
  
  // Close modal and open cart
  closeProductModal();
  toggleCartDrawer(true);
}

function triggerWhatsAppOrderFromModal() {
  if (!currentSelectedModalDish) return;
  
  const dish = currentSelectedModalDish.dish;
  const qty = currentSelectedModalDish.quantity;
  const totalVal = currentSelectedModalDish.totalPrice;
  
  const addons = [];
  const checkboxes = document.querySelectorAll('input[name="addon"]:checked');
  checkboxes.forEach(cb => addons.push(cb.value));
  
  const addonsText = addons.length > 0 ? `\nAddons: ${addons.join(', ')}` : '';
  
  // WhatsApp prefilled compiler
  const text = `Hello FoodHub Restaurant,\n\nI would like to place a Direct Order:\nDish: ${dish.name}\nQuantity: ${qty}\nPrice: ₹${totalVal}${addonsText}\n\nPlease confirm availability.\n\nThank you.`;
  
  // Register Activity in CRM
  registerCRMActivity('WhatsApp Order Draft', 'Anonymous', `${qty}x ${dish.name} (₹${totalVal})`);
  kpis.whatsappOrders++;
  updateKPIMetricsUI();
  
  // Open WhatsApp Link
  window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(text)}`, '_blank');
}

// ==================== CART AND DRAWER SYSTEMS ====================
function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  
  if (open) {
    drawer.classList.add('active');
    overlay.classList.add('active');
    updateCartUI();
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }
}

function addDishToCartDirect(dishId) {
  const dish = menuItems.find(item => item.id === dishId);
  if (!dish) return;
  
  pushItemToCartState(dish.id, dish.name, 1, dish.price, dish.img, []);
  
  // Pulse cart icon badge for micro-animation feel
  const badge = document.getElementById('cart-badge-count');
  badge.style.transform = 'scale(1.3)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
  
  // Toast alert notification
  showToastNotification(`Added <strong>${dish.name}</strong> to cart!`);
}

function pushItemToCartState(id, name, qty, price, img, addons) {
  // Check if item exists in cart with matching addons
  const addonsStr = addons.sort().join(',');
  const existingIndex = cart.findIndex(item => item.id === id && item.addons.sort().join(',') === addonsStr);
  
  if (existingIndex > -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push({
      cartId: `C-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      id: id,
      name: name,
      qty: qty,
      price: price,
      img: img,
      addons: addons
    });
  }
  
  updateCartBadge();
}

function changeCartQty(cartId, val) {
  const index = cart.findIndex(item => item.cartId === cartId);
  if (index === -1) return;
  
  cart[index].qty += val;
  if (cart[index].qty < 1) {
    cart.splice(index, 1);
  }
  
  updateCartBadge();
  updateCartUI();
}

function removeCartItem(cartId) {
  const index = cart.findIndex(item => item.cartId === cartId);
  if (index === -1) return;
  
  cart.splice(index, 1);
  
  updateCartBadge();
  updateCartUI();
}

function updateCartBadge() {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('cart-badge-count').innerText = count;
  document.getElementById('mobile-cart-badge-count').innerText = count;
}

function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const emptyState = document.getElementById('cart-empty-state-box');
  const footerBox = document.getElementById('cart-footer-box');
  
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'flex';
    footerBox.style.display = 'none';
    return;
  }
  
  emptyState.style.display = 'none';
  footerBox.style.display = 'block';
  container.innerHTML = '';
  
  let subtotal = 0;
  cart.forEach(item => {
    const cost = item.price * item.qty;
    subtotal += cost;
    
    const addonsLabel = item.addons.length > 0 
      ? `<p style="font-size:0.75rem; color:var(--accent);">+ ${item.addons.join(', ')}</p>` 
      : '';
      
    container.innerHTML += `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p style="font-size:0.8rem; margin-bottom:4px;">₹${item.price} each</p>
          ${addonsLabel}
        </div>
        
        <div class="cart-item-qty-actions">
          <button class="cart-qty-btn" onclick="changeCartQty('${item.cartId}', -1)">-</button>
          <span class="cart-qty-val">${item.qty}</span>
          <button class="cart-qty-btn" onclick="changeCartQty('${item.cartId}', 1)">+</button>
        </div>
        
        <span class="cart-item-price" style="margin-left: 12px;">₹${cost}</span>
        <button class="btn-remove-item" onclick="removeCartItem('${item.cartId}')">
          <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
        </button>
      </div>
    `;
  });
  
  document.getElementById('cart-subtotal-label').innerText = `₹${subtotal}`;
  document.getElementById('cart-total-label').innerText = `₹${subtotal}`;
  
  lucide.createIcons();
}

function triggerWhatsAppCartCheckout() {
  if (cart.length === 0) return;
  
  let itemsText = '';
  let total = 0;
  cart.forEach(item => {
    const cost = item.price * item.qty;
    total += cost;
    const addonsTxt = item.addons.length > 0 ? ` (+ ${item.addons.join(', ')})` : '';
    itemsText += `- ${item.qty}x ${item.name}${addonsTxt} (₹${cost})\n`;
  });
  
  const text = `Hello FoodHub Restaurant,\n\nI would like to place a direct delivery order from the website:\n\nOrdered Items:\n${itemsText}\nTotal Bill: ₹${total}\n\nDelivery Address details:\nName: Patron Guest\nPhone: (Synced on Chat)\n\nPlease confirm availability and payment options.\n\nThank you.`;
  
  // Log into CRM database
  pushLiveOrderToCRM('Direct WhatsApp Order', 'Patron Guest', itemsText.replace(/\n/g, '; '), total);
  
  // Push recent order to customer profile account drawer
  const roContainer = document.getElementById('account-recent-orders-container');
  if (roContainer) {
    const orderId = `FH-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsLine = cart.map(item => `${item.qty}x ${item.name}`).join(', ');
    roContainer.innerHTML = `
      <div class="recent-order-card" style="animation: slideInToast 0.3s ease-out;">
        <div class="ro-header">
          <span>ORDER #${orderId}</span>
          <span class="ro-status">Pending</span>
        </div>
        <div class="ro-items">${itemsLine}</div>
        <div class="ro-price">₹${total} • WhatsApp Order</div>
      </div>
      ${roContainer.innerHTML}
    `;
  }
  
  // Open WhatsApp Link
  window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(text)}`, '_blank');
  
  // Empty Cart & Close Drawer
  cart = [];
  updateCartBadge();
  toggleCartDrawer(false);
}

function simulateDirectOnlineCheckout() {
  if (cart.length === 0) return;
  
  let itemsText = '';
  let total = 0;
  cart.forEach(item => {
    const cost = item.price * item.qty;
    total += cost;
    itemsText += `${item.qty}x ${item.name}; `;
  });
  
  // Simulate payment processing
  showToastNotification("Processing Secure Payment Gateway (0% Platform fees)...");
  
  setTimeout(() => {
    showToastNotification("Payment Successful! Order sent to kitchen.");
    pushLiveOrderToCRM('Direct Web Order', 'Patron Guest', itemsText, total);
    
    // Add reward points (10% of order value)
    const pointsEarned = Math.round(total / 10);
    let ptsEl = document.getElementById('user-loyalty-points');
    let currentPts = parseInt(ptsEl.innerText);
    ptsEl.innerHTML = `${currentPts + pointsEarned} <span>pts</span>`;
    
    // Push recent order to customer profile account
    const roContainer = document.getElementById('account-recent-orders-container');
    const orderId = `FH-${Math.floor(1000 + Math.random() * 9000)}`;
    roContainer.innerHTML = `
      <div class="recent-order-card">
        <div class="ro-header">
          <span>ORDER #${orderId}</span>
          <span class="ro-status">Pending</span>
        </div>
        <div class="ro-items">${itemsText.substring(0, itemsText.length - 2)}</div>
        <div class="ro-price">₹${total} • Paid Online</div>
      </div>
      ${roContainer.innerHTML}
    `;
    
    // Reset Cart
    cart = [];
    updateCartBadge();
    toggleCartDrawer(false);
  }, 2000);
}

function triggerDirectWhatsAppDish(dishId) {
  const dish = menuItems.find(item => item.id === dishId);
  if (!dish) return;
  
  const text = `Hello FoodHub Restaurant,\n\nI would like to order: \nDish: ${dish.name}\nQuantity: 1\nPrice: ₹${dish.price}\n\nPlease confirm availability and preparation time.\n\nThank you.`;
  
  registerCRMActivity('WhatsApp Order Draft', 'Anonymous', `1x ${dish.name} (₹${dish.price})`);
  kpis.whatsappOrders++;
  updateKPIMetricsUI();
  
  window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(text)}`, '_blank');
}

// Subscribe to monthly tiffin plan
function subscribeTiffin(planName, price) {
  showToastNotification(`Redirecting to WhatsApp to setup your <strong>${planName}</strong>...`);
  
  const text = `Hello FoodHub Tiffin Services,\n\nI want to subscribe to the monthly plan:\nPlan: ${planName}\nPrice: ${price}/month\n\nPlease confirm onboarding steps and delivery timing slots.\n\nThank you.`;
  
  registerCRMActivity('Tiffin Subscription Request', 'Patron Guest', `${planName} (${price})`);
  
  setTimeout(() => {
    window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(text)}`, '_blank');
  }, 1000);
}

// User Profile Account Drawer
function toggleAccountDrawer(open) {
  const drawer = document.getElementById('account-drawer');
  const overlay = document.getElementById('account-overlay');
  
  if (open) {
    drawer.classList.add('active');
    overlay.classList.add('active');
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }
}

// ==================== TABLE RESERVATIONS ====================
function handleTableBookingSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById('res-name').value;
  const phone = document.getElementById('res-phone').value;
  const guests = document.getElementById('res-guests').value;
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const requests = document.getElementById('res-requests').value || 'None';
  
  // Submit animation
  showToastNotification("Submitting your luxury table booking...");
  
  setTimeout(() => {
    showToastNotification("Table Reservation Confirmed!");
    
    // Add to metrics
    kpis.reservations++;
    updateKPIMetricsUI();
    
    // Sync into Owner Dashboard Stream
    registerCRMActivity('Table Reserved', name, `Table for ${guests} Guests on ${date} at ${time} (Req: ${requests})`);
    
    // Push customer to database CRM
    syncUserToCRMDatabase(name, phone, '', 'Table Reservation');
    
    // Push recent booking to customer profile account drawer list
    const rbContainer = document.getElementById('account-recent-bookings-container');
    if (rbContainer) {
      const noBookings = rbContainer.querySelector('.no-bookings-message');
      if (noBookings) noBookings.remove();
      
      const bookingId = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
      rbContainer.innerHTML = `
        <div class="recent-order-card" style="border-left: 4px solid var(--accent); animation: slideInToast 0.3s ease-out;">
          <div class="ro-header">
            <span>BOOKING #${bookingId}</span>
            <span class="ro-status" style="color:var(--accent);">Confirmed</span>
          </div>
          <div class="ro-items">Table for ${guests} Guests</div>
          <div class="ro-price">${date} at ${time} • ${requests !== 'None' ? requests : 'No special requests'}</div>
        </div>
        ${rbContainer.innerHTML}
      `;
    }
    
    // Clear Form inputs
    document.getElementById('table-booking-form').reset();
  }, 1500);
}

// ==================== DINE-IN SERVICE CALLS ====================
function triggerPhoneServiceCall(serviceType) {
  const btn = (serviceType === 'Waiter Call') ? 'btn-phone-call-waiter' : 'btn-phone-req-bill';
  const el = document.getElementById(btn);
  
  el.style.background = '#D97706';
  el.innerHTML = `<i data-lucide="loader" style="animation:spin 1s linear infinite;"></i> Processing Alert...`;
  lucide.createIcons();
  
  // Play chime alert
  simulateIncomingOrderSoundAlert();
  
  setTimeout(() => {
    el.style.background = '';
    if (serviceType === 'Waiter Call') {
      el.innerHTML = `<i data-lucide="check-circle"></i> Waiter Summoned!`;
      showToastNotification("Service Alert Sent! Waiter is on the way to Table #04.");
    } else {
      el.innerHTML = `<i data-lucide="check-circle"></i> Bill Requested!`;
      showToastNotification("Bill Request Sent! Staff preparing your checks.");
    }
    lucide.createIcons();
    
    // Add to kitchen ticket alerts as Dine-In alerts
    const ticketId = `QR-${Math.floor(100 + Math.random() * 900)}`;
    const newAlert = {
      id: ticketId,
      time: 'Just Now',
      type: 'Dine-In QR',
      table: 'Table #04',
      name: 'Guest Diners',
      items: serviceType === 'Waiter Call' ? '🔔 REQUEST: SUMMON WAITER SERVICE' : '💳 REQUEST: SETTLE BILL',
      qty: '-',
      status: 'new'
    };
    
    kitchenTickets.unshift(newAlert);
    renderKitchenQueue();
    
    // Sync into activity logger
    registerCRMActivity('Dine-In QR Ping', 'Table #04', serviceType);
    
    setTimeout(() => {
      if (serviceType === 'Waiter Call') {
        el.innerHTML = `<i data-lucide="bell"></i> Call Waiter`;
      } else {
        el.innerHTML = `<i data-lucide="receipt"></i> Request Bill`;
      }
      lucide.createIcons();
    }, 4000);
    
  }, 1200);
}

// ==================== LEAD GENERATION MODAL ====================
function openLeadPopup() {
  document.getElementById('lead-popup').classList.add('active');
}

function closeLeadPopup() {
  document.getElementById('lead-popup').classList.remove('active');
}

function handleLeadSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById('lead-name').value;
  const phone = document.getElementById('lead-phone').value;
  const email = document.getElementById('lead-email').value;
  const favFood = document.getElementById('lead-fav-food').value;
  
  showToastNotification("Generating your coupon code...");
  
  setTimeout(() => {
    // Save state locally to prevent repeat popups
    localStorage.setItem('leadSubmitted', 'true');
    closeLeadPopup();
    
    // Trigger success alert
    showToastNotification(`Welcome Offer Active! Check your WhatsApp number <strong>${phone}</strong> for code FIRST15.`);
    
    // Sync Lead into Owner Dashboard CRM
    registerCRMActivity('Discount Lead Sign-Up', name, `15% OFF (Prefers ${favFood})`);
    syncUserToCRMDatabase(name, phone, email, favFood);
    
    // Set Profile details in account drawer
    document.getElementById('user-profile-name').innerText = name;
    document.getElementById('user-profile-phone').innerText = phone;
    
  }, 1200);
}

// ==================== OWNER DASHBOARD DATA SYNC & ACTIONS ====================

function recalculateSavings() {
  const slider = document.getElementById('calc-sales-slider');
  const salesVal = parseFloat(slider.value);
  
  // Format Indian Currency Representation
  const formatCur = (num) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);
  
  // Math values
  const commissionCost = Math.round(salesVal * 0.25);
  const webCom = 0;
  
  // Set values labels
  document.getElementById('calc-sales-label').innerText = formatCur(salesVal);
  document.getElementById('calc-rev-agg').innerText = formatCur(salesVal);
  document.getElementById('calc-loss-agg').innerText = formatCur(commissionCost);
  document.getElementById('calc-pocket-agg').innerText = formatCur(salesVal - commissionCost);
  
  document.getElementById('calc-rev-web').innerText = formatCur(salesVal);
  document.getElementById('calc-pocket-web').innerText = formatCur(salesVal);
  
  // Set annual savings highlight
  const annualSavings = commissionCost * 12;
  document.getElementById('calc-annual-savings-label').innerText = formatCur(annualSavings);
}

function renderCRMDatabase() {
  const tbody = document.getElementById('db-crm-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  crmDatabase.forEach(customer => {
    const totalValFormatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(customer.totalVal);
    tbody.innerHTML += `
      <tr>
        <td>
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="author-avatar" style="width:36px; height:36px; font-size:0.85rem;">${customer.name.substring(0, 1)}</div>
            <strong>${customer.name}</strong>
          </div>
        </td>
        <td>${customer.phone}</td>
        <td>${customer.email || 'N/A'}</td>
        <td><span class="crm-badge-dish">${customer.favDish}</span></td>
        <td style="text-align:center;">${customer.totalOrders}</td>
        <td style="font-weight:700; color:var(--primary);">${totalValFormatted}</td>
        <td>
          <button class="btn-camp-launch" style="padding:6px 12px; font-size:0.75rem;" onclick="launchPersonalWhatsAppPromo('${customer.name}', '${customer.phone}', '${customer.favDish}')">
            <i data-lucide="message-square" style="width:12px; height:12px;"></i> WhatsApp Promo
          </button>
        </td>
      </tr>
    `;
  });
  
  lucide.createIcons();
}

function syncUserToCRMDatabase(name, phone, email, favFood) {
  // Check if exists
  const exists = crmDatabase.find(c => c.phone === phone);
  if (!exists) {
    crmDatabase.unshift({
      id: Date.now(),
      name: name,
      phone: phone,
      email: email || `${name.toLowerCase().replace(' ', '')}@gmail.com`,
      favDish: favFood,
      totalOrders: 1,
      totalVal: 450 // base simulation value
    });
    renderCRMDatabase();
  }
}

function pushLiveOrderToCRM(type, name, details, total) {
  // Sound chime
  simulateIncomingOrderSoundAlert();
  
  // Register Activity
  registerCRMActivity(type, name, details);
  
  // Update overall counters
  kpis.orders++;
  kpis.revenue += total;
  if (type === 'Direct WhatsApp Order' || type === 'WhatsApp Order Draft') {
    kpis.whatsappOrders++;
  }
  updateKPIMetricsUI();
  
  // Add to active kitchen tickets queue
  const ticketId = `TX-${Math.floor(500 + Math.random() * 500)}`;
  const ticket = {
    id: ticketId,
    time: 'Just Now',
    type: type.includes('WhatsApp') ? 'WhatsApp Order' : 'Web Order',
    table: '-',
    name: name,
    items: details,
    qty: 'Direct Order',
    status: 'new'
  };
  
  kitchenTickets.unshift(ticket);
  renderKitchenQueue();
}

function registerCRMActivity(type, name, details) {
  const tbody = document.getElementById('db-live-feed-tbody');
  if (!tbody) return;
  
  let badgeStyle = '';
  if (type.includes('Order')) {
    badgeStyle = 'background:#DCFCE7; color:#15803D;';
  } else if (type.includes('Table')) {
    badgeStyle = 'background:#E0F2FE; color:#0369A1;';
  } else if (type.includes('QR')) {
    badgeStyle = 'background:#FEF3C7; color:#D97706;';
  }
  
  const tr = document.createElement('tr');
  tr.style.animation = 'slideInToast 0.3s ease-out';
  tr.innerHTML = `
    <td>Just Now</td>
    <td><span class="crm-lead-badge" style="${badgeStyle}">${type}</span></td>
    <td><strong>${name}</strong></td>
    <td>${details}</td>
    <td><span style="color:var(--success); font-weight:700;">Synced</span></td>
  `;
  
  tbody.insertBefore(tr, tbody.firstChild);
}

function updateKPIMetricsUI() {
  document.getElementById('kpi-total-orders').innerText = kpis.orders;
  document.getElementById('kpi-revenue').innerText = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(kpis.revenue);
  document.getElementById('kpi-whatsapp-orders').innerText = kpis.whatsappOrders;
  document.getElementById('kpi-reservations').innerText = kpis.reservations;
}

// Kitchen Queue logic
function renderKitchenQueue() {
  const cols = {
    new: document.getElementById('list-tickets-new'),
    preparing: document.getElementById('list-tickets-preparing'),
    ready: document.getElementById('list-tickets-ready'),
    completed: document.getElementById('list-tickets-completed')
  };
  
  if (!cols.new) return;
  
  // Clear lists
  Object.keys(cols).forEach(k => cols[k].innerHTML = '');
  
  let ticketCounts = { new: 0, preparing: 0, ready: 0, completed: 0 };
  
  kitchenTickets.forEach(ticket => {
    ticketCounts[ticket.status]++;
    
    let btnLabel = '';
    let nextStatus = '';
    if (ticket.status === 'new') {
      btnLabel = 'Accept & Prepare';
      nextStatus = 'preparing';
    } else if (ticket.status === 'preparing') {
      btnLabel = 'Mark as Ready';
      nextStatus = 'ready';
    } else if (ticket.status === 'ready') {
      btnLabel = 'Dispatch / Deliver';
      nextStatus = 'completed';
    }
    
    const actionButton = btnLabel 
      ? `<div class="ticket-actions">
          <button class="btn-ticket-next" onclick="advanceTicketStatus('${ticket.id}', '${nextStatus}')">
            ${btnLabel} <i data-lucide="arrow-right" style="width:12px; height:12px;"></i>
          </button>
         </div>`
      : `<div style="color:var(--success); font-size:0.75rem; font-weight:700; display:flex; align-items:center; gap:4px; justify-content:flex-end;">
          <i data-lucide="check-circle" style="width:14px; height:14px;"></i> Completed
         </div>`;
         
    const tableBadge = ticket.table !== '-' 
      ? `<span class="ticket-dine-in-badge">${ticket.table}</span>`
      : `<span class="ticket-dine-in-badge" style="background:#E5E7EB; color:#4B5563;">${ticket.type}</span>`;
      
    cols[ticket.status].innerHTML += `
      <div class="kitchen-ticket">
        <div class="ticket-header">
          <span>TICKET #${ticket.id}</span>
          <span>${ticket.time}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:0.85rem; color:var(--primary);">${ticket.name}</strong>
          ${tableBadge}
        </div>
        <div class="ticket-title">${ticket.items}</div>
        <div class="ticket-qty">Qty: ${ticket.qty}</div>
        ${actionButton}
      </div>
    `;
  });
  
  // Set count indicators
  document.getElementById('count-new-tickets').innerText = ticketCounts.new;
  document.getElementById('count-prep-tickets').innerText = ticketCounts.preparing;
  document.getElementById('count-ready-tickets').innerText = ticketCounts.ready;
  document.getElementById('count-delivered-tickets').innerText = ticketCounts.completed;
  
  // Sidebar count badge
  document.getElementById('db-kitchen-queue-count').innerText = ticketCounts.new;
  
  lucide.createIcons();
}

function advanceTicketStatus(ticketId, newStatus) {
  const idx = kitchenTickets.findIndex(t => t.id === ticketId);
  if (idx === -1) return;
  
  kitchenTickets[idx].status = newStatus;
  kitchenTickets[idx].time = 'Just Now';
  
  if (newStatus === 'completed') {
    showToastNotification(`Order ticket <strong>${ticketId}</strong> completed and settled!`);
  }
  
  renderKitchenQueue();
}

function simulateIncomingOrderSoundAlert() {
  const snd = document.getElementById('sound-alert');
  if (snd) {
    snd.volume = 0.5;
    snd.play().catch(e => console.log('Audio playback block handled'));
  }
}

// Marketing Automation Simulation
function launchMarketingBroadcast(campaignName, discountPercent) {
  const terminal = document.getElementById('mktg-terminal-log');
  const loader = document.getElementById('campaign-sim-loader');
  
  loader.classList.add('active');
  terminal.innerHTML = `[INFO] Initializing campaign: "${campaignName}"...\n`;
  
  // Reset simulation numbers
  document.getElementById('mktg-stat-sent').innerText = '0';
  document.getElementById('mktg-stat-read').innerText = '0%';
  document.getElementById('mktg-stat-conversions').innerText = '0';
  
  const totalRecipients = crmDatabase.length;
  let sentCount = 0;
  
  // Simulate steps
  setTimeout(() => {
    terminal.innerHTML += `[INFO] Fetching direct customer CRM database records... Found ${totalRecipients} active customers.\n`;
    terminal.innerHTML += `[API] Connecting to WhatsApp messaging gateway integration...\n`;
  }, 1000);

  setTimeout(() => {
    terminal.innerHTML += `[API] Sending WhatsApp custom template blocks with code: FOOD${discountPercent}...\n`;
    
    // Animate counter
    let interval = setInterval(() => {
      sentCount++;
      document.getElementById('mktg-stat-sent').innerText = sentCount;
      terminal.innerHTML += `[SUCCESS] Sent WhatsApp offer payload to ${crmDatabase[sentCount-1].name} (${crmDatabase[sentCount-1].phone})\n`;
      terminal.scrollTop = terminal.scrollHeight;
      
      if (sentCount >= totalRecipients) {
        clearInterval(interval);
        
        // Finalize results simulation
        setTimeout(() => {
          document.getElementById('mktg-stat-read').innerText = '94%'; // average WhatsApp open rate
          const conversions = Math.round(totalRecipients * 0.25); // 25% order response
          document.getElementById('mktg-stat-conversions').innerText = conversions;
          
          terminal.innerHTML += `\n[SUMMARY] Broadcast Complete!\n`;
          terminal.innerHTML += `- Total Messages Sent: ${totalRecipients}\n`;
          terminal.innerHTML += `- Read / Delivered Rate: 94%\n`;
          terminal.innerHTML += `- Estimated Immediate Dinner conversions: ${conversions} Orders\n`;
          terminal.scrollTop = terminal.scrollHeight;
          
          loader.classList.remove('active');
          showToastNotification(`WhatsApp Campaign "${campaignName}" broadcasted successfully!`);
          
          // Add to live orders metrics to simulate sales bump
          kpis.orders += conversions;
          kpis.revenue += conversions * 350;
          kpis.whatsappOrders += conversions;
          updateKPIMetricsUI();
          
        }, 800);
      }
    }, 400);
    
  }, 2200);
}

function launchPersonalWhatsAppPromo(name, phone, favFood) {
  switchDashboardTab(5);
  const terminal = document.getElementById('mktg-terminal-log');
  const loader = document.getElementById('campaign-sim-loader');
  
  loader.classList.add('active');
  terminal.innerHTML = `[INFO] Preparing 1-on-1 VIP personal loyalty recall...\n`;
  
  setTimeout(() => {
    terminal.innerHTML += `[API] Formatting custom template details for: ${name}\n`;
    terminal.innerHTML += `[API] Sourcing favorite dish recommendation: "${favFood}"\n`;
  }, 800);

  setTimeout(() => {
    terminal.innerHTML += `[SUCCESS] Broadcasted WhatsApp message directly: "Hi ${name}! We noticed you love our ${favFood}. Order it direct tonight & get free dessert. [Link]"\n`;
    document.getElementById('mktg-stat-sent').innerText = '1';
    document.getElementById('mktg-stat-read').innerText = '100%';
    document.getElementById('mktg-stat-conversions').innerText = '1';
    
    loader.classList.remove('active');
    showToastNotification(`Direct WhatsApp Promo dispatched to ${name}!`);
    
    // Place simulated order bump in kitchen queue
    kpis.orders++;
    kpis.revenue += 299;
    kpis.whatsappOrders++;
    updateKPIMetricsUI();
    
    const ticketId = `TX-${Math.floor(600 + Math.random() * 300)}`;
    kitchenTickets.unshift({
      id: ticketId,
      time: 'Just Now',
      type: 'WhatsApp Promo',
      table: '-',
      name: name,
      items: `1x ${favFood} (Marketing Broadcast Link)`,
      qty: 'Promo Order',
      status: 'new'
    });
    renderKitchenQueue();
    
  }, 1800);
}


// ==================== DYNAMIC CHARTS (HTML5 Canvas Drawing) ====================
function drawCanvasCharts() {
  const canvasRev = document.getElementById('chart-revenue-trends');
  const canvasPop = document.getElementById('chart-popular-dishes');
  
  if (!canvasRev || !canvasPop) return;
  
  // Resize canvas according to layout dimensions
  const dpr = window.devicePixelRatio || 1;
  
  // Set sizes
  const rectRev = canvasRev.parentElement.getBoundingClientRect();
  canvasRev.width = rectRev.width * dpr;
  canvasRev.height = 250 * dpr;
  canvasRev.style.width = `${rectRev.width}px`;
  canvasRev.style.height = `250px`;
  
  const rectPop = canvasPop.parentElement.getBoundingClientRect();
  canvasPop.width = rectPop.width * dpr;
  canvasPop.height = 250 * dpr;
  canvasPop.style.width = `${rectPop.width}px`;
  canvasPop.style.height = `250px`;
  
  // Draw Chart 1: Revenue Trends Line Chart
  const ctxRev = canvasRev.getContext('2d');
  ctxRev.scale(dpr, dpr);
  ctxRev.clearRect(0, 0, rectRev.width, 250);
  
  // Draw background grids
  ctxRev.strokeStyle = '#F3F4F6';
  ctxRev.lineWidth = 1.5;
  for (let i = 1; i <= 4; i++) {
    const y = 30 + i * 40;
    ctxRev.beginPath();
    ctxRev.moveTo(40, y);
    ctxRev.lineTo(rectRev.width - 20, y);
    ctxRev.stroke();
  }
  
  // X Axis labels
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const xStep = (rectRev.width - 70) / 6;
  ctxRev.fillStyle = '#9CA3AF';
  ctxRev.font = '600 11px Outfit, sans-serif';
  days.forEach((day, idx) => {
    ctxRev.fillText(day, 45 + idx * xStep, 215);
  });
  
  // Line Data points (Aggregators vs Direct Website orders)
  const dataAgg = [12000, 15000, 11000, 16000, 22000, 25000, 19000];
  const dataWeb = [2000, 3500, 5000, 8000, 11000, 15000, 18450]; // Rapid growth direct
  
  // Max value scale (25000 peak)
  const yScale = 140 / 25000;
  
  // Helper to map values to coordinates
  const getCoords = (idx, val) => {
    return {
      x: 45 + idx * xStep,
      y: 190 - val * yScale
    };
  };
  
  // Draw Line 1: Aggregator Sales (Gray Line)
  ctxRev.strokeStyle = '#D1D5DB';
  ctxRev.lineWidth = 2.5;
  ctxRev.beginPath();
  let firstAgg = getCoords(0, dataAgg[0]);
  ctxRev.moveTo(firstAgg.x, firstAgg.y);
  for (let i = 1; i < dataAgg.length; i++) {
    let pt = getCoords(i, dataAgg[i]);
    ctxRev.lineTo(pt.x, pt.y);
  }
  ctxRev.stroke();
  
  // Draw Line 2: Direct Website Sales (Gold Line)
  ctxRev.strokeStyle = '#D97706';
  ctxRev.lineWidth = 4;
  ctxRev.beginPath();
  let firstWeb = getCoords(0, dataWeb[0]);
  ctxRev.moveTo(firstWeb.x, firstWeb.y);
  for (let i = 1; i < dataWeb.length; i++) {
    let pt = getCoords(i, dataWeb[i]);
    ctxRev.lineTo(pt.x, pt.y);
  }
  ctxRev.stroke();
  
  // Draw Dots for web sales
  ctxRev.fillStyle = '#D97706';
  for (let i = 0; i < dataWeb.length; i++) {
    let pt = getCoords(i, dataWeb[i]);
    ctxRev.beginPath();
    ctxRev.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
    ctxRev.fill();
    ctxRev.strokeStyle = '#FFFFFF';
    ctxRev.lineWidth = 2;
    ctxRev.stroke();
  }
  
  // Draw chart legends
  ctxRev.fillStyle = '#222222';
  ctxRev.fillText('Direct Web Revenue', 40, 20);
  ctxRev.fillStyle = '#D97706';
  ctxRev.fillRect(160, 12, 12, 10);
  
  ctxRev.fillStyle = '#222222';
  ctxRev.fillText('Aggregator Sales', 190, 20);
  ctxRev.fillStyle = '#D1D5DB';
  ctxRev.fillRect(300, 12, 12, 10);
  
  
  // Draw Chart 2: Popular Dishes Bar Chart
  const ctxPop = canvasPop.getContext('2d');
  ctxPop.scale(dpr, dpr);
  ctxPop.clearRect(0, 0, rectPop.width, 250);
  
  const popularData = [
    { name: 'Butter Chicken', qty: 74 },
    { name: 'Paneer Lababdar', qty: 58 },
    { name: 'Dal Makhani', qty: 49 },
    { name: 'Veg Thali', qty: 42 },
    { name: 'Chicken Biryani', qty: 35 }
  ];
  
  const maxQty = 80;
  const barMaxLen = rectPop.width - 150;
  
  popularData.forEach((dish, idx) => {
    const y = 30 + idx * 38;
    
    // Draw Text Labels
    ctxPop.fillStyle = '#111111';
    ctxPop.font = '600 12px Outfit, sans-serif';
    ctxPop.fillText(dish.name, 20, y + 14);
    
    // Draw Bar Backgrounds
    ctxPop.fillStyle = '#F3F4F6';
    ctxPop.fillRect(130, y, barMaxLen, 18);
    
    // Draw Bar Golds
    const barWidth = (dish.qty / maxQty) * barMaxLen;
    ctxPop.fillStyle = idx === 0 ? '#111111' : '#D97706'; // highlight #1
    ctxPop.fillRect(130, y, barWidth, 18);
    
    // Qty Text Labels
    ctxPop.fillStyle = '#374151';
    ctxPop.font = 'bold 11px Outfit, sans-serif';
    ctxPop.fillText(`${dish.qty} Sold`, 140 + barWidth, y + 14);
  });
}

// ==================== LIVE SOCIAL PROOF POPUPS SYSTEM ====================
const socialToastFeed = [
  { name: 'Aman Verma from Rohini', action: 'ordered', item: 'Butter Chicken Combo', time: '1m ago' },
  { name: 'Neha Singhal from Saket', action: 'reserved', item: 'Family Dining Table', time: '2m ago' },
  { name: 'Siddharth from Sector 15', action: 'ordered', item: 'Paneer Lababdar & Naan', time: 'Just Now' },
  { name: 'Ankita Sen from Patel Nagar', action: 'joined', item: 'VIP Reward Loyalty Club', time: '3m ago' },
  { name: 'Rahul Roy from Dwarka', action: 'ordered', item: 'Deluxe Tiffin Meal Plan', time: '5m ago' }
];

function startSocialProofToasts() {
  const toast = document.getElementById('social-proof-toast');
  const toastMsg = document.getElementById('social-toast-msg');
  const toastTime = document.getElementById('social-toast-time');
  
  if (!toast) return;
  
  let currentIdx = 0;
  
  const showNextToast = () => {
    const data = socialToastFeed[currentIdx];
    
    let actionSpan = `<span class="action-bold">ordered</span>`;
    if (data.action === 'reserved') {
      actionSpan = `<span class="action-bold" style="color:var(--info);">reserved</span>`;
    } else if (data.action === 'joined') {
      actionSpan = `<span class="action-bold" style="color:var(--accent);">joined</span>`;
    }
    
    toastMsg.innerHTML = `<span class="user-name">${data.name}</span> ${actionSpan} <strong>${data.item}</strong>`;
    toastTime.innerText = data.time;
    
    // Slide In
    toast.classList.add('active');
    
    // Slide Out after 5 seconds
    setTimeout(() => {
      toast.classList.remove('active');
    }, 5000);
    
    currentIdx = (currentIdx + 1) % socialToastFeed.length;
  };
  
  // Rotate every 15 seconds
  setTimeout(showNextToast, 4000); // initial trigger
  setInterval(showNextToast, 16000);
}

// ==================== AI FOOD ASSISTANT FLOATING CHATBOT ====================
function toggleChatbotWindow() {
  const chatbotWin = document.getElementById('chatbot-window');
  const triggerIcon = document.getElementById('chatbot-trigger-icon');
  
  if (chatbotWin.classList.contains('active')) {
    chatbotWin.classList.remove('active');
    triggerIcon.setAttribute('data-lucide', 'message-circle');
  } else {
    chatbotWin.classList.add('active');
    triggerIcon.setAttribute('data-lucide', 'x');
  }
  lucide.createIcons();
}

function handleChatbotInputSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('chatbot-user-input');
  const query = input.value;
  if (query.trim() === '') return;
  
  // Append user bubble
  appendChatBubble(query, 'user');
  input.value = '';
  
  // Respond
  setTimeout(() => {
    processChatbotResponse(query);
  }, 600);
}

function triggerChatbotAction(action) {
  appendChatBubble(action, 'user');
  
  setTimeout(() => {
    processChatbotResponse(action);
  }, 600);
}

function appendChatBubble(text, sender, shortcutItem = null) {
  const container = document.getElementById('chatbot-messages-container');
  if (!container) return;
  
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.innerHTML = text;
  
  if (shortcutItem) {
    const shortcut = document.createElement('div');
    shortcut.className = 'chat-card-shortcut';
    shortcut.innerHTML = `<span>Add ${shortcutItem.name} (₹${shortcutItem.price})</span> <i data-lucide="plus-circle" style="width:14px; height:14px;"></i>`;
    shortcut.onclick = () => {
      addDishToCartDirect(shortcutItem.id);
      toggleChatbotWindow();
      toggleCartDrawer(true);
    };
    bubble.appendChild(shortcut);
  }
  
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
  lucide.createIcons();
}

function processChatbotResponse(query) {
  const q = query.toLowerCase();
  
  if (q.includes('veg')) {
    const vegDishes = menuItems.filter(d => d.isVeg === true);
    const dish = vegDishes[Math.floor(Math.random() * vegDishes.length)];
    appendChatBubble(`Here is a delicious vegetarian option: <strong>${dish.name}</strong>. It has ${dish.calories} calories. Would you like to add it to your order?`, 'bot', dish);
    
  } else if (q.includes('non-veg') || q.includes('chicken') || q.includes('meat')) {
    const nonVegDishes = menuItems.filter(d => d.isVeg === false);
    const dish = nonVegDishes[Math.floor(Math.random() * nonVegDishes.length)];
    appendChatBubble(`I highly recommend our signature non-veg: <strong>${dish.name}</strong>. Slow cooked and perfect with Butter Naan!`, 'bot', dish);
    
  } else if (q.includes('best seller') || q.includes('popular') || q.includes('special')) {
    const dish = menuItems.find(d => d.badge === 'best-seller');
    appendChatBubble(`Our absolute customer favorite is the <strong>${dish.name}</strong> (₹${dish.price}). Owners love how fast this item checks out directly!`, 'bot', dish);
    
  } else if (q.includes('table') || q.includes('book') || q.includes('reserve')) {
    appendChatBubble(`Sure, I can help you secure a table. Click here to jump down to our Table Booking form.`, 'bot');
    setTimeout(() => {
      scrollToId('reservation-section');
      toggleChatbotWindow();
    }, 1200);
    
  } else {
    // Generic fallback
    appendChatBubble(`I am checking our gourmet recipes... How about trying a warm <strong>Fudge Chocolate Brownie</strong> for dessert?`, 'bot', menuItems.find(d => d.id === 8));
  }
}

// ==================== UTILITY ANIMATIONS & SCROLLS ====================
function showToastNotification(htmlContent) {
  // Create quick floating overlay notification
  const notification = document.createElement('div');
  notification.className = 'social-proof-toast active';
  notification.style.position = 'fixed';
  notification.style.bottom = '90px';
  notification.style.right = '24px';
  notification.style.zIndex = '1300';
  notification.style.pointerEvents = 'auto';
  notification.style.display = 'flex';
  notification.style.animation = 'slideInToast 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28)';
  
  notification.innerHTML = `
    <div class="toast-image-box" style="background:var(--accent-light); color:var(--accent);">
      <i data-lucide="check"></i>
    </div>
    <div class="toast-info" style="padding-right:10px;">
      <p class="toast-text" style="font-size:0.85rem;">${htmlContent}</p>
    </div>
  `;
  
  document.body.appendChild(notification);
  lucide.createIcons();
  
  setTimeout(() => {
    notification.style.transform = 'translateY(40px) scale(0.95)';
    notification.style.opacity = '0';
    notification.style.transition = 'all 0.4s ease-out';
    setTimeout(() => notification.remove(), 400);
  }, 4000);
}

function scrollToMenu() {
  document.getElementById('menu-section').scrollIntoView({ behavior: 'smooth' });
}

function scrollToDineInPanel() {
  const panel = document.getElementById('dine-in-section');
  if (panel) panel.scrollIntoView({ behavior: 'smooth' });
}

function scrollToId(elementId) {
  const el = document.getElementById(elementId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function openQuickWhatsAppOrder() {
  const text = `Hello FoodHub Restaurant,\n\nI am viewing your online digital menu and would like to place a direct takeaway order.\n\nPlease share today's daily specials and combos.\n\nThank you.`;
  
  registerCRMActivity('WhatsApp Menu Scan', 'Anonymous Customer', 'Direct menu chat initiated');
  
  window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(text)}`, '_blank');
}

// ==================== INTERACTIVE DEMO TOUR GUIDE SYSTEM ====================
let tourStep = 0;

const tourSteps = [
  {
    title: "Welcome to FoodHub Demo! 🍲",
    desc: "This interactive guide will walk you through the key features designed to impress restaurant owners and close sales for ChesitaWorkHub.",
    highlightId: null,
    action: () => setView('customer')
  },
  {
    title: "1. Adaptable Demo Modes ⚙️",
    desc: "Switch configurations instantly between <strong>Dine-In Mode</strong>, <strong>Takeaway Mode</strong>, and <strong>Tiffin Mode</strong>. Point out to owners how this single website handles standard dining, home delivery, or monthly corporate meal subscriptions!",
    highlightId: "btn-mode-restaurant",
    action: () => {
      setView('customer');
      scrollToId('home');
    }
  },
  {
    title: "2. Dine-In Table QR Simulator 📱",
    desc: "Show owners how customers can scan a QR code at their table to view the digital menu, page a waiter, or request the bill. Test the <strong>Call Waiter</strong> button on the mock phone to trigger a service alert!",
    highlightId: "dine-in-section",
    action: () => {
      setView('customer');
      setDemoMode('restaurant');
      setTimeout(() => scrollToDineInPanel(), 100);
    }
  },
  {
    title: "3. Direct Customer Ordering 🍔",
    desc: "Demonstrate direct web ordering. Browse the digital menu, use search keywords, search filter tags, view ingredients/calories, and add items directly to the cart. No aggregators, no commission markup!",
    highlightId: "menu-section",
    action: () => {
      setView('customer');
      setTimeout(() => scrollToMenu(), 100);
    }
  },
  {
    title: "4. Business Owner CRM Dashboard 💼",
    desc: "Switch to the dashboard to show owners the administrative backend. Orders, discount lead sign-ups, and service alerts placed by guests update this console in real-time!",
    highlightId: "btn-view-owner",
    action: () => setView('owner')
  },
  {
    title: "5. Commission Savings Calculator 💰",
    desc: "A massive sales trigger. Adjust the monthly revenue slider to demonstrate exactly how much profit is lost to third-party delivery platforms vs. keeping it all with their direct website brand.",
    highlightId: "db-nav-tab2",
    action: () => {
      setView('owner');
      switchDashboardTab(2);
    }
  },
  {
    title: "6. Active Kitchen & Service Queue 🍳",
    desc: "A real-time staff execution queue. Direct web orders and QR waiter calls automatically sound a bell alert and populate active kitchen preparation cards.",
    highlightId: "db-nav-tab3",
    action: () => {
      setView('owner');
      switchDashboardTab(3);
    }
  },
  {
    title: "7. Customer CRM Database & Marketing 📣",
    desc: "Demonstrate direct customer data ownership. Launch marketing campaigns, weekend promo WhatsApp broadcasts, or send direct 1-to-1 discount coupon templates directly to your client list.",
    highlightId: "db-nav-tab4",
    action: () => {
      setView('owner');
      switchDashboardTab(4);
    }
  }
];

function startDemoTour() {
  tourStep = 0;
  document.getElementById('tour-overlay').classList.add('active');
  renderTourStep();
}

function nextTourStep() {
  clearTourHighlights();
  
  tourStep++;
  if (tourStep >= tourSteps.length) {
    endDemoTour();
  } else {
    renderTourStep();
  }
}

function skipTour() {
  clearTourHighlights();
  endDemoTour();
}

function endDemoTour() {
  document.getElementById('tour-overlay').classList.remove('active');
  localStorage.setItem('tourCompleted', 'true');
  showToastNotification("Interactive tour complete! Feel free to click around the demo.");
  
  // Redirect back to Customer view and scroll to top!
  setView('customer');
  setTimeout(() => {
    scrollToId('home');
  }, 200);
}

function clearTourHighlights() {
  const highlighted = document.querySelectorAll('.tour-pulse-hint');
  highlighted.forEach(el => el.classList.remove('tour-pulse-hint'));
}

function renderTourStep() {
  const step = tourSteps[tourStep];
  const tourBox = document.getElementById('tour-box');
  
  if (step.action) {
    step.action();
  }
  
  if (step.highlightId) {
    setTimeout(() => {
      const target = document.getElementById(step.highlightId);
      if (target) {
        target.classList.add('tour-pulse-hint');
        if (currentView === 'customer') {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, 150);
  }
  
  const isLast = tourStep === tourSteps.length - 1;
  const btnNextLabel = isLast ? 'Finish Tour' : 'Next Step';
  const btnNextIcon = isLast ? 'check-circle' : 'arrow-right';
  
  tourBox.innerHTML = `
    <div class="tour-step-indicator">Step ${tourStep + 1} of ${tourSteps.length}</div>
    <h3 class="tour-title">${step.title}</h3>
    <p class="tour-desc">${step.desc}</p>
    <div class="tour-footer">
      <button class="btn-outline" style="padding: 8px 18px; font-size:0.85rem;" onclick="skipTour()">
        Skip Tour
      </button>
      <button class="btn-accent" style="padding: 8px 18px; font-size:0.85rem;" onclick="nextTourStep()">
        ${btnNextLabel} <i data-lucide="${btnNextIcon}" style="width:14px; height:14px; display:inline-block; vertical-align:middle; margin-left:4px;"></i>
      </button>
    </div>
  `;
  
  lucide.createIcons();
}

// Sync active states on scroll for site-nav and mobile bottom actions
function handleScrollHighlight() {
  if (currentView !== 'customer') return;
  
  const sections = ['home', 'dine-in-section', 'categories-section', 'specials-section', 'menu-section', 'reviews-section', 'reservation-section', 'gallery-section', 'delivery-section'];
  let currentSection = 'home';
  
  const scrollPosition = window.scrollY + 220; // Offset for headers
  
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetHeight > 0 && el.offsetTop > 0) {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSection = id;
      }
    }
  });
  
  // Sync desktop navigation active state
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.classList.add('active');
    } else if (currentSection === 'dine-in-section' && href === '#dine-in-section') {
      link.classList.add('active');
    } else if (currentSection === 'categories-section' && href === '#menu-section') {
      link.classList.add('active');
    } else if (currentSection === 'specials-section' && href === '#menu-section') {
      link.classList.add('active');
    } else if (currentSection === 'gallery-section' && href === '#reviews-section') {
      link.classList.add('active');
    }
  });

  // Sync mobile bottom actions active state
  const bottomBtns = document.querySelectorAll('.mobile-bottom-actions .mobile-bottom-btn');
  bottomBtns.forEach(btn => btn.classList.remove('active'));
  
  if (currentSection === 'home') {
    document.querySelector('.mobile-bottom-actions button[onclick*="home"]')?.classList.add('active');
  } else if (currentSection === 'menu-section' || currentSection === 'specials-section' || currentSection === 'categories-section') {
    document.querySelector('.mobile-bottom-actions button[onclick*="menu-section"]')?.classList.add('active');
  }
}

// ==================== MOBILE UTILITY FUNCTIONS ====================

/**
 * Toggles the demo control bar expand/collapse on mobile.
 * Only active on small screens; does nothing on desktop.
 */
function toggleDemoBar() {
  if (window.innerWidth > 768) return;

  const bar = document.getElementById('demo-control-bar');
  const siteNav = document.querySelector('.site-nav');
  bar.classList.toggle('expanded');

  // After the CSS transition, recalculate the site-nav top position
  setTimeout(() => {
    const barHeight = bar.getBoundingClientRect().height;
    if (siteNav) siteNav.style.top = barHeight + 'px';

    const viewContainers = document.querySelectorAll('.view-container.active');
    viewContainers.forEach(vc => {
      vc.style.paddingTop = (barHeight + 56) + 'px';
    });
  }, 360);
}

/**
 * Smooth-scrolls to a section by ID, accounting for sticky demo bar + nav heights.
 */
function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const demoBar = document.getElementById('demo-control-bar');
  const siteNav = document.querySelector('.site-nav');
  const demoH = demoBar ? demoBar.getBoundingClientRect().height : 65;
  const navH = (siteNav && window.innerWidth <= 768) ? 56 : 0;
  const offset = demoH + navH + 8;

  const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: targetTop, behavior: 'smooth' });

  // Update mobile bottom nav active state
  const bottomBtns = document.querySelectorAll('.mobile-bottom-actions .mobile-bottom-btn');
  bottomBtns.forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.querySelector(`.mobile-bottom-actions button[onclick*="${id}"]`);
  if (activeBtn) activeBtn.classList.add('active');
}

/**
 * Auto-collapse demo bar and reset inline styles on resize to desktop.
 */
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    const bar = document.getElementById('demo-control-bar');
    if (bar) bar.classList.remove('expanded');
    const siteNav = document.querySelector('.site-nav');
    if (siteNav) siteNav.style.top = '';
    document.querySelectorAll('.view-container').forEach(vc => vc.style.paddingTop = '');
  }
});

/**
 * Toggles the mobile floating action button (FAB) menu.
 * @param {boolean} [open] - Optional state to force open/close.
 */
function toggleMobileFAB(open) {
  const root = document.getElementById('m-fab-root');
  const backdrop = document.getElementById('m-fab-backdrop');
  if (!root || !backdrop) return;

  const isOpen = (typeof open === 'boolean') ? open : !root.classList.contains('open');

  if (isOpen) {
    root.classList.add('open');
    backdrop.classList.add('active');
  } else {
    root.classList.remove('open');
    backdrop.classList.remove('active');
  }
}

let currentReviewSlide = 0;
let reviewInterval = null;

/**
 * Transitions the mobile reviews carousel to a specific slide index.
 */
function setMobileReviewSlide(index) {
  currentReviewSlide = index;
  const track = document.getElementById('mobile-review-track');
  const dots = document.querySelectorAll('.m-carousel-dots .m-carousel-dot');
  if (!track) return;
  
  // Slide the track
  track.style.transform = `translateX(-${index * 100}vw)`;
  
  // Update dots
  dots.forEach((dot, idx) => {
    if (idx === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

/**
 * Starts auto-sliding of the mobile reviews carousel.
 */
function startMobileReviewAutoSlide() {
  if (reviewInterval) clearInterval(reviewInterval);
  reviewInterval = setInterval(() => {
    let next = (currentReviewSlide + 1) % 3;
    setMobileReviewSlide(next);
  }, 4000);
}

/**
 * Sets up touch swiping logic for the mobile reviews carousel.
 */
function setupReviewSwipeDetect() {
  const container = document.getElementById('mobile-review-carousel');
  if (!container) return;
  let startX = 0;
  let endX = 0;
  
  container.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    if (reviewInterval) clearInterval(reviewInterval);
  }, { passive: true });
  
  container.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    let diff = startX - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        let next = Math.min(currentReviewSlide + 1, 2);
        setMobileReviewSlide(next);
      } else {
        let prev = Math.max(currentReviewSlide - 1, 0);
        setMobileReviewSlide(prev);
      }
    }
    startMobileReviewAutoSlide();
  }, { passive: true });
}
