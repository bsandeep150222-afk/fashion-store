// ---------------- SELECTORS ----------------
const cartCount = document.querySelector(".cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const wishlistButtons = document.querySelectorAll(".wishlist-btn");
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");
const menuItems = document.getElementById("menuitems");
const backToTop = document.getElementById("backToTop");
const countdown = document.getElementById("countdown");

const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// ---------------- LOCAL STORAGE ----------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------------- CART COUNT ----------------
function updateCartCount() {
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// ---------------- ADD TO CART ----------------
addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const quantityInput = document.getElementById("quantity");
    const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;

    for (let i = 0; i < quantity; i++) {
      const product = {
        name: button.dataset.name,
        price: parseFloat(button.dataset.price),
      };

      cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    alert(`${button.dataset.name} added to cart!`);
  });
});

// ---------------- DISPLAY CART PAGE ----------------
function displayCartItems() {
  if (!cartItemsContainer || !cartTotal) return;

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="background:white; padding:30px; border-radius:20px; box-shadow:0 6px 20px rgba(0,0,0,0.06); text-align:center;">
        <h3>Your cart is empty</h3>
        <p style="margin-top:10px;">Add some products to your cart.</p>
      </div>
    `;
    cartTotal.textContent = "0.00";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += Number(item.price);

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div style="
        background:white;
        padding:20px;
        margin-bottom:20px;
        border-radius:15px;
        box-shadow:0 6px 20px rgba(0,0,0,0.06);
        display:flex;
        justify-content:space-between;
        align-items:center;
        flex-wrap:wrap;
        gap:15px;
      ">
        <div>
          <h4 style="margin-bottom:8px;">${item.name}</h4>
          <p>$${Number(item.price).toFixed(2)}</p>
        </div>

        <button class="small-btn remove-btn" data-index="${index}">
          Remove
        </button>
      </div>
    `;

    cartItemsContainer.appendChild(cartItem);
  });

  cartTotal.textContent = total.toFixed(2);

  // remove item buttons
  const removeButtons = document.querySelectorAll(".remove-btn");

  removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      displayCartItems();
    });
  });
}

// ---------------- SEARCH ----------------
if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const searchValue = searchInput.value.toLowerCase();

    productCards.forEach((product) => {
      const productName =
        product.querySelector("h4")?.textContent.toLowerCase() || "";

      if (productName.includes(searchValue)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
}

// ---------------- WISHLIST ----------------
wishlistButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    btn.textContent = btn.classList.contains("active") ? "♥" : "♡";
  });
});

// ---------------- MOBILE MENU ----------------
function toggleMenu() {
  if (menuItems) {
    menuItems.classList.toggle("show-menu");
  }
}
window.toggleMenu = toggleMenu;

// ---------------- BACK TO TOP ----------------
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ---------------- OFFER COUNTDOWN ----------------
if (countdown) {
  const offerDate = new Date("April 10, 2026 23:59:59").getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = offerDate - now;

    if (distance < 0) {
      countdown.innerHTML = "Offer Expired";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdown.innerHTML = `Offer ends in: ${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// ---------------- NEWSLETTER ----------------
const newsletterForm = document.querySelector(".newsletter form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to Blue Store!");
    newsletterForm.reset();
  });
}

// ---------------- INIT ----------------
updateCartCount();
displayCartItems();
