let cart = [];

/* SLIDESHOW */
let currentSlideIndex = 0;
let slides, dots;

function showSlide(index) {
  if (!slides || !dots) return;
  
  if (index >= slides.length) {
    currentSlideIndex = 0;
  } else if (index < 0) {
    currentSlideIndex = slides.length - 1;
  } else {
    currentSlideIndex = index;
  }

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlideIndex);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlideIndex);
  });
}

function changeSlide(direction) {
  showSlide(currentSlideIndex + direction);
}

function currentSlide(index) {
  showSlide(index - 1);
}

// Auto-play slideshow
let slideshowInterval;

function autoPlaySlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
  }
  slideshowInterval = setInterval(() => {
    changeSlide(1);
  }, 5000); // Change slide every 5 seconds
}

// Initialize slideshow when page loads
document.addEventListener('DOMContentLoaded', () => {
  slides = document.querySelectorAll('.slide');
  dots = document.querySelectorAll('.dot');
  showSlide(0);
  autoPlaySlideshow();
});

/* ADD TO CART */
function addToCart(name, image) {
  const item = cart.find(i => i.name === name);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, image, quantity: 1 });
  }

  updateCartCount();
  alert(name + " added to cart");
}

/* CART COUNT */
function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  document.getElementById("cart-count").textContent = count;
}

/* OPEN / CLOSE CART */
function openCart() {
  document.getElementById("cart-modal").style.display = "flex"; // only opens on click
  renderCart(); // update cart items
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none"; // hides modal
}

/* RENDER CART */
function renderCart() {
  const list = document.getElementById("cart-items");
  list.innerHTML = "";

  cart.forEach((item, index) => {
    list.innerHTML += `
      <li class="cart-item">
        <img src="${item.image}">
        <div>
          <strong>${item.name}</strong><br>
          Qty: ${item.quantity}
        </div>
        <div class="cart-controls">
          <button onclick="changeQty(${index},1)">+</button>
          <button onclick="changeQty(${index},-1)">−</button>
          <button class="remove-btn" onclick="removeItem(${index})">✕</button>
        </div>
      </li>
    `;
  });
}

/* EDIT CART */
function changeQty(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCartCount();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}

/* WHATSAPP ORDER */
function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const phone = "27812757511";
  const message =
    "Hello Mav's Refreshments,%0A%0AOrder Request:%0A" +
    cart.map(i => `- ${i.name} (x${i.quantity})`).join("%0A") +
    "%0A%0AThank you.";

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

/* EMAIL ORDER */
function sendEmailOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const email = "sphamandlamavuso25@gmail.com";
  const subject = "Drink Order Request";
  const body =
    "Hello Mav's Refreshments,\n\nOrder Request:\n" +
    cart.map(i => `- ${i.name} (x${i.quantity})`).join("\n") +
    "\n\nThank you.";

  window.location.href =
    `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
