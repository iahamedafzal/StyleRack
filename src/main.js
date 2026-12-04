import './style.css';

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">STYLE<span>RACK.</span></a>

    <nav>
      <a href="#home">Home</a>
      <a href="#collections">Collections</a>
      <a href="#about">Our Story</a>
    </nav>

    <a href="#collections" class="cart">
      SHOP NOW <span>↗</span>
    </a>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content">
        <p class="eyebrow">THE NEW FASHION EXPERIENCE — 2026</p>

        <h1>
          BEYOND<br>
          THE <span>ORDINARY.</span>
        </h1>

        <p class="description">
          Discover a new expression of style.
          Designed for those who stand apart.
        </p>

        <a href="#collections" class="hero-button">
          EXPLORE COLLECTION <span>↗</span>
        </a>
      </div>

      <div class="hero-visual">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200"
          alt="Fashion model wearing a stylish outfit"
        >
        <div class="image-label">
          <span>01 / 06</span>
          <span>THE SIGNATURE COLLECTION</span>
        </div>
      </div>

      <div class="hero-bottom">
        <span>TIMELESS DESIGN.</span>
        <span>MODERN IDENTITY.</span>
        <span>EST. 2026</span>
      </div>
    </section>

    <section class="collections" id="collections">
      <div class="section-heading">
        <p class="eyebrow">CURATED FOR YOU</p>
        <h2>Discover your <em>style.</em></h2>
        <p>Explore our latest fashion collections.</p>
      </div>

      <div class="category-grid">
        <a href="#products" class="category">
          <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700" alt="T-shirts">
          <span>01 — T-SHIRTS</span>
        </a>

        <a href="#products" class="category">
          <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700" alt="Shirts">
          <span>02 — SHIRTS</span>
        </a>

        <a href="#products" class="category">
          <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=700" alt="Jeans">
          <span>03 — DENIM</span>
        </a>

        <a href="#products" class="category">
          <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700" alt="Jackets">
          <span>04 — JACKETS</span>
        </a>
      </div>
    </section>

    <section class="products" id="products">
      <div class="section-heading">
        <p class="eyebrow">THE LATEST EDIT</p>
        <h2>Selected <em>pieces.</em></h2>
        <p>Everyday essentials. Extraordinary style.</p>
      </div>

      <div class="product-grid">

        <figure class="product-card">
          <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700" alt="Classic white T-shirt">
          <figcaption>
            <h3>Essential White Tee</h3>
            <p>₹799</p>
            <button class="add-button">ADD TO CART</button>
          </figcaption>
        </figure>

        <figure class="product-card">
          <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700" alt="Classic shirt">
          <figcaption>
            <h3>Classic Everyday Shirt</h3>
            <p>₹1,299</p>
            <button class="add-button">ADD TO CART</button>
          </figcaption>
        </figure>

        <figure class="product-card">
          <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=700" alt="Denim jeans">
          <figcaption>
            <h3>Signature Denim</h3>
            <p>₹1,799</p>
            <button class="add-button">ADD TO CART</button>
          </figcaption>
        </figure>

        <figure class="product-card">
          <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700" alt="Fashion jacket">
          <figcaption>
            <h3>Modern Street Jacket</h3>
            <p>₹2,499</p>
            <button class="add-button">ADD TO CART</button>
          </figcaption>
        </figure>

      </div>
    </section>

    <section class="cart-section" id="cart">
      <div class="section-heading">
        <p class="eyebrow">YOUR SELECTION</p>
        <h2>Shopping <em>bag.</em></h2>
      </div>

      <div id="cart-items">
        <p class="empty-cart">Your shopping bag is empty.</p>
      </div>

      
<div class="order-summary">
<h3>ORDER SUMMARY</h3>

<div class="summary-row">
  <span>Subtotal</span>
  <span id="cart-subtotal">₹0</span>
</div>

<div class="summary-row">
  <span>Delivery</span>
  <span>FREE</span>
</div>

<div class="summary-total">
  <span>Total Amount</span>
  <span id="cart-total">₹0</span>
</div>

<button id="place-order" class="place-order-btn">
  PLACE ORDER ↗
</button>
</div>

    </section>

    <section class="about" id="about">
      <p class="eyebrow">STYLE IS AN IDENTITY</p>
      <h2>Wear your<br><em>own story.</em></h2>
      <p>StyleRack — A different perspective on everyday fashion.</p>
    </section>
  </main>

  <footer>
    <a href="#" class="logo">STYLE<span>RACK.</span></a>
    <p>BEYOND THE ORDINARY. © 2026</p>
  </footer>
`;


// SHOPPING CART FUNCTIONALITY

const cart = [];

const addButtons = document.querySelectorAll('.add-button');

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.closest('.product-card');

    const name = product.querySelector('h3').textContent;
    const priceText = product.querySelector('figcaption p').textContent;
    const price = Number(priceText.replace(/[^\d]/g, ''));

    const existingProduct = cart.find((item) => item.name === name);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();
  });
});

function updateCart() {
  const cartItems = document.querySelector('#cart-items');
  const totalDisplay = document.querySelector('#cart-total');
  const subtotalDisplay = document.querySelector('#cart-subtotal');
  cartItems.innerHTML = '';

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">

        <div class="cart-product-info">
          <strong>${item.name}</strong>
          <p>₹${item.price.toLocaleString('en-IN')}</p>
        </div>

        <div class="cart-actions">
          <button class="quantity-btn" data-index="${index}" data-action="decrease">−</button>

          <span>${item.quantity}</span>

          <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>

          <button class="remove-btn" data-index="${index}">REMOVE</button>
        </div>

        <strong>₹${(item.price * item.quantity).toLocaleString('en-IN')}</strong>

      </div>
    `;
  });

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your shopping bag is empty.</p>';
  }

  subtotalDisplay.textContent = '₹' + total.toLocaleString('en-IN');
totalDisplay.textContent = '₹' + total.toLocaleString('en-IN');
}

// QUANTITY AND REMOVE FUNCTIONALITY

document.querySelector('#cart-items').addEventListener('click', (event) => {
  const index = Number(event.target.dataset.index);

  if (event.target.classList.contains('quantity-btn')) {
    const action = event.target.dataset.action;

    if (action === 'increase') {
      cart[index].quantity++;
    } else if (action === 'decrease') {
      cart[index].quantity--;

      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
    }

    updateCart();
  }

  if (event.target.classList.contains('remove-btn')) {
    cart.splice(index, 1);
    updateCart();
  }
});

// PLACE ORDER FUNCTIONALITY

const placeOrderButton = document.querySelector('#place-order');

placeOrderButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your shopping bag is empty.');
    return;
  }

  const orderNumber = 'SR' + Date.now().toString().slice(-6);

  const confirmation = document.createElement('div');
  confirmation.className = 'order-overlay';

  confirmation.innerHTML = `
    <div class="confirmation-box">
      <div class="success-icon">✓</div>

      <p class="eyebrow">STYLE RACK</p>

      <h2>ORDER <em>CONFIRMED.</em></h2>

      <p class="confirmation-message">
        Thank you for choosing StyleRack.
        Your order has been successfully placed.
      </p>

      <p class="order-number">
        ORDER NUMBER: ${orderNumber}
      </p>

      <button class="continue-shopping">
        CONTINUE SHOPPING ↗
      </button>
    </div>
  `;

  document.body.appendChild(confirmation);

  cart.length = 0;
  updateCart();

  confirmation.querySelector('.continue-shopping').addEventListener('click', () => {
    confirmation.remove();
    document.querySelector('#collections').scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// PREMIUM SCROLL REVEAL

const revealElements = document.querySelectorAll(
  '.section-heading, .category, .product-card, .about'
);

revealElements.forEach((element) => {
  element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
