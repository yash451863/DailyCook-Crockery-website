// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const countElement = document.querySelector('.cart-count');
  if (countElement) {
    countElement.textContent = cart.length || 0;
  }
}

function addToCart(product) {
  cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: 1
  });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  showNotification('Product added to cart!');
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #C8A97E;
    color: white;
    padding: 1rem 2rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(44,90,160,0.3);
    z-index: 10000;
    transform: translateX(400px);
    transition: transform 0.3s;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Product details quantity
function initQuantitySelector() {
  const quantityInput = document.querySelector('.quantity-input');
  const decreaseBtn = document.querySelector('.quantity-btn[data-action="decrease"]');
  const increaseBtn = document.querySelector('.quantity-btn[data-action="increase"]');
  
  if (quantityInput) {
    decreaseBtn.addEventListener('click', () => {
      let value = parseInt(quantityInput.value);
      if (value > 1) {
        quantityInput.value = value - 1;
      }
    });
    
    increaseBtn.addEventListener('click', () => {
      let value = parseInt(quantityInput.value);
      quantityInput.value = value + 1;
    });
  }
}

// Search functionality
function initSearch() {
  const searchInput = document.querySelector('.search-box');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        window.location.href = 'shop.html?search=' + encodeURIComponent(searchInput.value);
      }
    });
  }
}

// Newsletter
function initNewsletter() {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('Thank you for subscribing!');
      newsletterForm.reset();
    });
  }
}

// Cart page functionality
function renderCart() {
  const cartContainer = document.querySelector('.cart-items');
  const cartTotalDiv = document.querySelector('#cartTotal');
  
  if (cartContainer) {
    if (cart.length > 0) {
      cartContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
          <div class="cart-item-image" style="background-image: url('${item.image}'); background-size: cover; background-position: center;"></div>
          <div class="cart-item-details" style="flex: 1;">
            <h4>${item.name}</h4>
            <p>Qty: ${item.quantity}</p>
          </div>
          <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
          <button class="btn" style="background: #dc3545; padding: 8px 16px; font-size: 0.9rem;" onclick="removeFromCart(${index})">Remove</button>
        </div>
      `).join('');
      
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      
      document.querySelector('#totalItems').textContent = totalItems;
      document.querySelector('#cartTotalAmount').textContent = total.toLocaleString();
      
      if (cartTotalDiv) {
        cartTotalDiv.style.display = 'block';
      }
    } else {
      cartContainer.innerHTML = `
        <div style="text-align: center; padding: 4rem 2rem; color: #666;">
          <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started!</p>
          <a href="shop.html" class="btn" style="margin-top: 1rem;">Continue Shopping</a>
        </div>
      `;
      
      if (cartTotalDiv) {
        cartTotalDiv.style.display = 'none';
      }
    }
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Contact form
function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('Thank you! Your message has been sent.');
      contactForm.reset();
    });
  }
}

// Login form
function initLoginForm() {
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('Login successful!');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
}

// Sample products data
const products = [
  { id: 1, name: 'Non-Stick Frying Pan', price: 1299, category: 'Cookware', image: 'pan.jpg', rating: 4.8 },
  { id: 2, name: 'Electric Kettle', price: 1899, category: 'Appliances', image: 'kettle.jpg', rating: 4.6 },
  { id: 3, name: 'Stainless Steel Set', price: 2499, category: 'Utensils', image: 'utensils.jpg', rating: 4.9 },
  { id: 4, name: 'Ceramic Dinner Plates', price: 1799, category: 'Dinnerware', image: 'plates.jpg', rating: 4.7 },
  { id: 5, name: 'Blender Pro', price: 3499, category: 'Appliances', image: 'blender.jpg', rating: 4.5 },
  { id: 6, name: 'Cast Iron Skillet', price: 2199, category: 'Cookware', image: 'skillet.jpg', rating: 4.9 }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  initSearch();
  initNewsletter();
  initQuantitySelector();
  initContactForm();
  initLoginForm();
  initProductSliders();
  
  // Load cart on cart page
  if (window.location.pathname.includes('cart.html')) {
    renderCart();
  }
});

// new
let countDownDate = new Date().getTime() + (6 * 24 * 60 * 60 * 1000);

setInterval(function () {
  let now = new Date().getTime();
  let distance = countDownDate - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;
}, 1000);

// Product slider init
function initProductSliders() {
  const sliders = document.querySelectorAll('.product-slider');
  sliders.forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const prev = slider.querySelector('.slider-prev');
    const next = slider.querySelector('.slider-next');

    if (!track) return;

    const getScrollAmount = () => {
      const card = track.querySelector('.slider-card');
      if (!card) return track.clientWidth;
      const style = getComputedStyle(track);
      const gap = parseInt(style.gap) || 16;
      return Math.round(card.offsetWidth + gap);
    };

    if (next) {
      next.addEventListener('click', () => {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
      });
    }

    if (prev) {
      prev.addEventListener('click', () => {
        track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
      });
    }

    // Support pointer drag for horizontal scroll
    let isDown = false, startX, scrollLeft;
    track.addEventListener('pointerdown', (e) => {
      isDown = true;
      track.setPointerCapture(e.pointerId);
      startX = e.clientX;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const x = e.clientX;
      const walk = startX - x;
      track.scrollLeft = scrollLeft + walk;
    });
    track.addEventListener('pointerup', (e) => {
      isDown = false;
      try { track.releasePointerCapture(e.pointerId); } catch (err) {}
    });
    track.addEventListener('pointerleave', () => { isDown = false; });
  });
}
