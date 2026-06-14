// =============================================
// VEEPALI - Main JavaScript
// =============================================

// ---- HERO SLIDER ----
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
let currentSlide = 0;
let sliderTimeout;
const slideDurations = [2000, 12000];

function goToSlide(index) {
  // Remove active from all
  slides.forEach(s => {
    s.classList.remove('active');
    s.classList.remove('zoom-out');
  });
  indicators.forEach(ind => {
    ind.classList.remove('active');
    // Reset animation by removing and re-adding
    ind.innerHTML = '';
  });

  currentSlide = index;

  // Activate current slide with zoom effect
  slides[currentSlide].classList.add('active');
  
  // After the slide becomes visible, slowly zoom out for cinematic feel
  setTimeout(() => {
    slides[currentSlide].classList.add('zoom-out');
  }, 50);

  // Set custom duration for the indicator
  const duration = slideDurations[currentSlide] || 4000;
  indicators[currentSlide].style.setProperty('--ind-duration', duration + 'ms');
  
  // Activate indicator with fill animation
  indicators[currentSlide].classList.add('active');

  // Schedule next slide
  clearTimeout(sliderTimeout);
  sliderTimeout = setTimeout(nextSlide, duration);
}

function nextSlide() {
  if (window.innerWidth <= 768) return;
  const next = (currentSlide + 1) % slides.length;
  goToSlide(next);
}

// Indicator click
indicators.forEach((ind, i) => {
  ind.addEventListener('click', () => {
    goToSlide(i);
  });
});

// Initialize slider
if (slides.length > 0) {
  goToSlide(0);
}

// ---- HERO PARTICLES (Bokeh Effect) ----
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  
  const count = window.innerWidth < 768 ? 12 : 20;
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    
    const size = Math.random() * 8 + 4;
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const duration = Math.random() * 4 + 4;
    const delay = Math.random() * 6;
    
    particle.style.setProperty('--size', size + 'px');
    particle.style.setProperty('--duration', duration + 's');
    particle.style.setProperty('--delay', delay + 's');
    particle.style.left = left + '%';
    particle.style.top = top + '%';
    
    container.appendChild(particle);
  }
}

createParticles();

// ---- MENU DATA ----
const menuData = [
  // VEG STARTER
  {name:"Onion Pakoda",price:90,cat:"VEG STARTER",veg:true},
  {name:"Paneer Pakoda",price:179,cat:"VEG STARTER",veg:true},
  {name:"Chilli Potato",price:179,cat:"VEG STARTER",veg:true},
  {name:"Baby Corn Chilli",price:242,cat:"VEG STARTER",veg:true},
  {name:"Baby Corn Crispy",price:242,cat:"VEG STARTER",veg:true},
  {name:"Golden Fry Baby Corn",price:242,cat:"VEG STARTER",veg:true},
  {name:"Veg Manchurian",price:230,cat:"VEG STARTER",veg:true},
  {name:"Paneer 65",price:242,cat:"VEG STARTER",veg:true},
  {name:"Paneer Manchurian",price:242,cat:"VEG STARTER",veg:true},
  {name:"Chilli Paneer Dry/Gravy",price:252,cat:"VEG STARTER",veg:true},
  {name:"Corn Chilli",price:252,cat:"VEG STARTER",veg:true},
  {name:"Chilli Mushroom Dry",price:260,cat:"VEG STARTER",veg:true},
  {name:"Chilli Mushroom Crispy",price:260,cat:"VEG STARTER",veg:true},
  {name:"Paneer Crispy",price:275,cat:"VEG STARTER",veg:true},
  // NON-VEG STARTER
  {name:"Chicken Pakoda 8 pcs",price:210,cat:"NON-VEG STARTER",veg:false},
  {name:"Chicken Chilli Dry",price:252,cat:"NON-VEG STARTER",veg:false},
  {name:"Chicken Chilli Gravy",price:252,cat:"NON-VEG STARTER",veg:false},
  {name:"Chicken 65",price:252,cat:"NON-VEG STARTER",veg:false},
  {name:"Chicken Lollipop 6 pcs",price:252,cat:"NON-VEG STARTER",veg:false},
  {name:"Chicken Ghee Roast",price:280,cat:"NON-VEG STARTER",veg:false},
  // TANDOOR STARTER
  {name:"Paneer Tikka",price:275,cat:"TANDOOR STARTER",veg:true},
  {name:"Paneer Achari Tikka",price:285,cat:"TANDOOR STARTER",veg:true},
  {name:"Malai Paneer Tikka",price:285,cat:"TANDOOR STARTER",veg:true},
  {name:"Paneer Lassoni Tikka",price:275,cat:"TANDOOR STARTER",veg:true},
  {name:"Paneer Hariyali Tikka",price:285,cat:"TANDOOR STARTER",veg:true},
  {name:"Mushroom Tikka",price:280,cat:"TANDOOR STARTER",veg:true},
  {name:"Afghani Chicken Tikka",price:299,cat:"TANDOOR STARTER",veg:false},
  {name:"Hariyali Chicken Tikka",price:310,cat:"TANDOOR STARTER",veg:false},
  {name:"Achari Chicken Tikka",price:299,cat:"TANDOOR STARTER",veg:false},
  {name:"Tandoori Chicken Half",price:299,cat:"TANDOOR STARTER",veg:false},
  {name:"Tandoori Chicken Full",price:520,cat:"TANDOOR STARTER",veg:false},
  {name:"Chicken Seekh Kabab",price:299,cat:"TANDOOR STARTER",veg:false},
  {name:"Chicken Tikka",price:299,cat:"TANDOOR STARTER",veg:false,special:true},
  {name:"Chicken Malai Tikka",price:310,cat:"TANDOOR STARTER",veg:false},
  // RICE & BIRYANI
  {name:"Steam Rice",price:79,cat:"RICE & BIRYANI",veg:true},
  {name:"Jeera Rice",price:99,cat:"RICE & BIRYANI",veg:true},
  {name:"Onion Tomato Jeera Rice",price:119,cat:"RICE & BIRYANI",veg:true},
  {name:"Veg Fried Rice",price:159,cat:"RICE & BIRYANI",veg:true},
  {name:"Veg Pulao",price:189,cat:"RICE & BIRYANI",veg:true},
  {name:"Veg Biryani",price:199,cat:"RICE & BIRYANI",veg:true},
  {name:"Egg Fried Rice",price:149,cat:"RICE & BIRYANI",veg:false},
  {name:"Chicken Fried Rice",price:189,cat:"RICE & BIRYANI",veg:false},
  {name:"Egg Biryani",price:209,cat:"RICE & BIRYANI",veg:false},
  {name:"Chicken Biryani",price:259,cat:"RICE & BIRYANI",veg:false,special:true},
  {name:"Chicken Hyderabadi Biryani",price:279,cat:"RICE & BIRYANI",veg:false},
  {name:"Chicken Dum Biryani",price:279,cat:"RICE & BIRYANI",veg:false},
  {name:"Mutton Biryani",price:309,cat:"RICE & BIRYANI",veg:false},
  {name:"Mutton Hyderabadi Biryani",price:329,cat:"RICE & BIRYANI",veg:false},
  {name:"Mutton Dum Biryani",price:339,cat:"RICE & BIRYANI",veg:false},
  // NAAN & ROTI
  {name:"Tandoor Roti",price:32,cat:"NAAN & ROTI",veg:true},
  {name:"Tandoor Butter Roti",price:39,cat:"NAAN & ROTI",veg:true},
  {name:"Lachha Paratha Tawa",price:39,cat:"NAAN & ROTI",veg:true},
  {name:"Lachha Paratha Tandoor",price:45,cat:"NAAN & ROTI",veg:true},
  {name:"Naan",price:45,cat:"NAAN & ROTI",veg:true},
  {name:"Butter Naan",price:49,cat:"NAAN & ROTI",veg:true},
  {name:"Garlic Naan",price:51,cat:"NAAN & ROTI",veg:true},
  {name:"Missi Roti",price:59,cat:"NAAN & ROTI",veg:true},
  {name:"Aloo Kulcha",price:65,cat:"NAAN & ROTI",veg:true},
  {name:"Masala Kulcha",price:69,cat:"NAAN & ROTI",veg:true},
  {name:"Paneer Kulcha",price:75,cat:"NAAN & ROTI",veg:true},
  {name:"Cheese Garlic Naan",price:89,cat:"NAAN & ROTI",veg:true},
  // SOUP
  {name:"Veg Manchow Soup",price:99,cat:"SOUP",veg:true},
  {name:"Veg Hot & Sour Soup",price:99,cat:"SOUP",veg:true},
  {name:"Tomato Soup",price:99,cat:"SOUP",veg:true},
  {name:"Veg Sweet Corn Soup",price:120,cat:"SOUP",veg:true},
  {name:"Chicken Manchow Soup",price:130,cat:"SOUP",veg:false},
  {name:"Chicken Sweet Corn Soup",price:140,cat:"SOUP",veg:false},
  // SALAD & EXTRAS
  {name:"Papad",price:20,cat:"SALAD & EXTRAS",veg:true},
  {name:"Masala Papad",price:45,cat:"SALAD & EXTRAS",veg:true},
  {name:"Onion Salad",price:59,cat:"SALAD & EXTRAS",veg:true},
  {name:"Boondi Raita",price:89,cat:"SALAD & EXTRAS",veg:true},
  {name:"Mix Raita",price:79,cat:"SALAD & EXTRAS",veg:true},
  {name:"Mix Salad",price:99,cat:"SALAD & EXTRAS",veg:true},
  // THALI
  {name:"Plain Thali",price:149,cat:"THALI",veg:true},
  {name:"Special Thali",price:199,cat:"THALI",veg:true,special:true},
  {name:"Chicken Thali",price:159,cat:"THALI",veg:false},
  {name:"Mutton Thali",price:229,cat:"THALI",veg:false},
  {name:"Mutton Special Thali",price:399,cat:"THALI",veg:false},
  // VEG MAIN COURSE
  {name:"Aloo Gobi Seasonal",price:169,cat:"VEG MAIN COURSE",veg:true},
  {name:"Mix Vegetable",price:199,cat:"VEG MAIN COURSE",veg:true},
  {name:"Kashmiri Aloo Dum",price:199,cat:"VEG MAIN COURSE",veg:true},
  {name:"Matar Paneer",price:249,cat:"VEG MAIN COURSE",veg:true},
  {name:"Palak Paneer Seasonal",price:249,cat:"VEG MAIN COURSE",veg:true},
  {name:"Paneer Masala",price:265,cat:"VEG MAIN COURSE",veg:true},
  {name:"Kadhai Paneer",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Mushroom Masala",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Paneer Butter Masala",price:275,cat:"VEG MAIN COURSE",veg:true,special:true},
  {name:"Matar Mushroom",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Mushroom Lababdar",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Paneer Do Pyaza",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Mushroom Do Pyaza",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Paneer Lababdar",price:271,cat:"VEG MAIN COURSE",veg:true},
  {name:"Shahi Paneer",price:275,cat:"VEG MAIN COURSE",veg:true},
  {name:"Dal Fry",price:149,cat:"VEG MAIN COURSE",veg:true},
  {name:"Dal Tadka",price:159,cat:"VEG MAIN COURSE",veg:true},
  {name:"Dal Lehsuni",price:210,cat:"VEG MAIN COURSE",veg:true},
  // NON-VEG MAIN COURSE
  {name:"Egg Curry",price:119,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Egg Butter Masala",price:139,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Curry",price:299,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Masala",price:309,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Tikka Masala",price:309,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Butter Masala",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Lahori",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Kolhapuri",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Murgh Musallam",price:610,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Handi",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Rara Chicken",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Kadhai",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  {name:"Chicken Do Pyaza",price:319,cat:"NON-VEG MAIN COURSE",veg:false},
  // MUTTON
  {name:"Mutton Curry 2 pcs",price:199,cat:"MUTTON",veg:false,special:true},
  {name:"Mutton Curry 4 pcs",price:345,cat:"MUTTON",veg:false},
  {name:"Mutton Rogan Josh",price:359,cat:"MUTTON",veg:false},
  {name:"Mutton Kassa",price:359,cat:"MUTTON",veg:false},
  {name:"Mutton Kadhai",price:359,cat:"MUTTON",veg:false},
  {name:"Mutton Handi",price:359,cat:"MUTTON",veg:false},
  // DRINKS
  {name:"Cold Drink",price:0,cat:"DRINKS",veg:true,mrp:true},
  {name:"Virgin Mojito",price:90,cat:"DRINKS",veg:true},
  {name:"Mint Mojito",price:100,cat:"DRINKS",veg:true},
  {name:"Blue Mojito",price:110,cat:"DRINKS",veg:true},
  {name:"Mango Mocktail",price:125,cat:"DRINKS",veg:true},
  {name:"Strawberry Mocktail",price:125,cat:"DRINKS",veg:true},
  {name:"Kit-Kat Shake",price:135,cat:"DRINKS",veg:true},
  {name:"Oreo Shake",price:135,cat:"DRINKS",veg:true},
  {name:"Chocolate Shake",price:125,cat:"DRINKS",veg:true},
  {name:"Vanilla Shake",price:125,cat:"DRINKS",veg:true},
  {name:"Butter Scotch Shake",price:125,cat:"DRINKS",veg:true},
  {name:"Masala Coke",price:75,cat:"DRINKS",veg:true},
  {name:"Cold Coffee",price:125,cat:"DRINKS",veg:true,special:true},
  {name:"Cold Coffee With Ice Cream",price:135,cat:"DRINKS",veg:true},
  // DESSERT
  {name:"Vanilla Ice-Cream",price:85,cat:"DESSERT",veg:true},
  {name:"Strawberry Ice-Cream",price:85,cat:"DESSERT",veg:true},
  {name:"Chocolate Ice-Cream",price:85,cat:"DESSERT",veg:true},
  {name:"Butter Scotch Ice-Cream",price:85,cat:"DESSERT",veg:true},
  {name:"Mango Ice-Cream",price:85,cat:"DESSERT",veg:true},
  // TEA & COFFEE
  {name:"Tea",price:30,cat:"TEA & COFFEE",veg:true},
  {name:"Masala Tea",price:40,cat:"TEA & COFFEE",veg:true},
  {name:"Coffee",price:59,cat:"TEA & COFFEE",veg:true},
  // NOODLES
  {name:"Veg Chowmein",price:149,cat:"NOODLES",veg:true,special:true},
  {name:"Schezwan Chowmein",price:159,cat:"NOODLES",veg:true},
  {name:"Veg Hakka Noodles",price:169,cat:"NOODLES",veg:true},
  {name:"Paneer Chowmein",price:179,cat:"NOODLES",veg:true},
  {name:"Veg Singapuri Chowmein",price:210,cat:"NOODLES",veg:true},
  {name:"Paneer Singapuri Chowmein",price:220,cat:"NOODLES",veg:true},
  {name:"Egg Chowmein",price:159,cat:"NOODLES",veg:false},
  {name:"Chicken Chowmein",price:175,cat:"NOODLES",veg:false},
  {name:"Schezwan Chicken Noodles",price:175,cat:"NOODLES",veg:false},
  {name:"Chicken Hakka Noodles",price:199,cat:"NOODLES",veg:false},
  {name:"Chicken Singapuri Noodles",price:240,cat:"NOODLES",veg:false},
  // ROLLS
  {name:"Veg Roll",price:90,cat:"ROLLS",veg:true},
  {name:"Egg Roll",price:110,cat:"ROLLS",veg:false},
  {name:"Paneer Roll",price:110,cat:"ROLLS",veg:true},
  {name:"Chicken Roll",price:120,cat:"ROLLS",veg:false},
  {name:"Egg & Chicken Roll",price:140,cat:"ROLLS",veg:false},
  // MOMOS
  {name:"Veg Momos",price:99,cat:"MOMOS",veg:true,special:true},
  {name:"Veg Fried Momos",price:109,cat:"MOMOS",veg:true},
  {name:"Paneer Momos",price:110,cat:"MOMOS",veg:true},
  {name:"Paneer Fried Momos",price:129,cat:"MOMOS",veg:true},
  {name:"Chicken Momos",price:119,cat:"MOMOS",veg:false},
  {name:"Chicken Fried Momos",price:129,cat:"MOMOS",veg:false}
];

// ---- CART ----
let cart = JSON.parse(localStorage.getItem('vp_cart')) || [];

function saveCart() {
  localStorage.setItem('vp_cart', JSON.stringify(cart));
  updateCartUI();
  updateCartCount();
  updateMobileBar();
}

window.addToCart = function(name) {
  const item = menuData.find(i => i.name === name);
  if (!item || item.mrp) return;
  const existing = cart.find(c => c.name === name);
  if (existing) { existing.qty++; }
  else { cart.push({ name: item.name, price: item.price, qty: 1, veg: item.veg }); }
  saveCart();
  showToast(name + ' added to cart!');
  renderMenuCards();
};

window.changeQty = function(name, delta) {
  const item = cart.find(c => c.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.name !== name);
  saveCart();
  renderMenuCards();
};

window.removeFromCart = function(name) {
  cart = cart.filter(c => c.name !== name);
  saveCart();
  renderMenuCards();
};

function getTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function updateCartCount() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function updateMobileBar() {
  const bar = document.getElementById('mobileCartBar');
  if (!bar) return;
  const count = cart.reduce((s, i) => s + i.qty, 0);
  bar.style.display = count > 0 ? 'flex' : 'none';
  bar.querySelector('.mb-count').textContent = count + ' item' + (count !== 1 ? 's' : '');
  bar.querySelector('.mb-total').textContent = '₹' + getTotal();
}

function updateCartUI() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty"><div class="icon">🛒</div><p>Your cart is empty</p><p style="font-size:0.85rem">Add delicious items from our menu!</p></div>';
    totalEl.textContent = '₹0';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4><span class="${item.veg ? 'veg-indicator' : 'nonveg-indicator'}"></span>${item.name}</h4>
        <div class="ci-price">₹${item.price} each</div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">✕ Remove</button>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
      </div>
      <div style="min-width:65px;text-align:right;font-weight:700;color:var(--gold)">₹${item.price * item.qty}</div>
    </div>
  `).join('');
  totalEl.textContent = '₹' + getTotal();
}

// ---- CART SIDEBAR ----
window.openCart = function() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  updateCartUI();
};

window.closeCart = function() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
};

document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
document.getElementById('cartCloseBtn')?.addEventListener('click', closeCart);
document.getElementById('mobileCartBar')?.addEventListener('click', openCart);

// ---- WHATSAPP ORDER ----
function placeOrder() {
  if (cart.length === 0) { alert('Please add items to your cart first!'); return; }
  const name = document.getElementById('custName').value.trim();
  const mobile = document.getElementById('custMobile').value.trim();
  const orderType = document.getElementById('orderType').value;
  const address = document.getElementById('custAddress')?.value.trim() || '';
  const instructions = document.getElementById('custInstructions').value.trim();

  if (!name) { alert('Please enter your name.'); return; }
  if (!mobile || mobile.length < 10) { alert('Please enter a valid mobile number.'); return; }
  if (orderType === 'Delivery' && !address) { alert('Please enter your delivery address.'); return; }

  let msg = `Hello, I want to place an order.\n\n`;
  msg += `*Customer Name:* ${name}\n`;
  msg += `*Mobile Number:* ${mobile}\n`;
  msg += `*Order Type:* ${orderType}\n\n`;
  msg += `*Items:*\n`;
  cart.forEach((item, i) => {
    msg += `${i + 1}. ${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
  });
  msg += `\n*Total Amount: ₹${getTotal()}*\n`;
  if (orderType === 'Delivery') msg += `\n*Address:* ${address}\n`;
  if (instructions) msg += `\n*Special Instructions:* ${instructions}\n`;
  msg += `\nPlease confirm my order. 🙏`;

  const url = `https://wa.me/916200382581?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

document.getElementById('whatsappOrderBtn')?.addEventListener('click', placeOrder);

function toggleAddress() {
  const sel = document.getElementById('orderType');
  const addr = document.getElementById('addressField');
  if (addr) addr.style.display = sel.value === 'Delivery' ? 'block' : 'none';
}

document.getElementById('orderType')?.addEventListener('change', toggleAddress);

// ---- MENU RENDERING ----
const categories = [...new Set(menuData.map(i => i.cat))];
let activeCategory = 'RICE & BIRYANI';
let searchQuery = '';

function renderCategoryButtons() {
  const container = document.getElementById('catFilters');
  if (!container) return;
  let html = `<button class="cat-btn" data-cat="ALL">All</button>`;
  categories.forEach(cat => {
    html += `<button class="cat-btn${cat === 'RICE & BIRYANI' ? ' active' : ''}" data-cat="${cat}">${cat}</button>`;
  });
  container.innerHTML = html;

  // Add event listeners
  container.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      activeCategory = e.target.dataset.cat;
      container.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderMenuCards();
    });
  });
}

function renderMenuCards() {
  const container = document.getElementById('menuGrid');
  if (!container) return;
  let filtered = menuData;
  if (activeCategory !== 'ALL') filtered = filtered.filter(i => i.cat === activeCategory);
  if (searchQuery) filtered = filtered.filter(i => i.name.toLowerCase().includes(searchQuery));

  if (filtered.length === 0) {
    container.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray)"><p style="font-size:1.2rem">No items found</p></div>';
    return;
  }

  container.innerHTML = filtered.map(item => {
    const inCart = cart.find(c => c.name === item.name);
    const priceDisplay = item.mrp ? 'MRP' : '₹' + item.price;
    return `
      <div class="menu-card">
        ${item.special ? `<span class="today-badge">⭐ Today's Special</span>` : ''}
        <div class="menu-card-top">
          <span class="${item.veg ? 'veg-indicator' : 'nonveg-indicator'}"></span>
          <h4>${item.name}</h4>
        </div>
        <div class="price-row">
          <span class="price">${priceDisplay}</span>
          ${item.mrp ? '<span style="color:var(--gray);font-size:0.8rem">At MRP</span>' :
            inCart ? `
              <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', -1)">−</button>
                <span class="qty-num">${inCart.qty}</span>
                <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
              </div>` :
            `<button class="add-cart-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}')">+ Add</button>`
          }
        </div>
      </div>`;
  }).join('');
}

// Search
document.getElementById('menuSearch')?.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderMenuCards();
});

// ---- TOAST ----
function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// ---- MOBILE NAV ----
document.getElementById('hamburgerBtn')?.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// Close nav on link click
document.addEventListener('click', (e) => {
  if (e.target.matches('.nav-links a')) {
    document.querySelector('.nav-links').classList.remove('open');
  }
});

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
  document.querySelector('.navbar')?.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- INIT ----
renderCategoryButtons();
renderMenuCards();
updateCartCount();
updateCartUI();
updateMobileBar();
initScrollAnimations();
