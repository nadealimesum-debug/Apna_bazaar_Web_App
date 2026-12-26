
const products = [
  {
    id: 1,
    name: "Everyday White Sneakers",
    category: "Shoes",
    price: 3499,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Classic Black Watch",
    category: "Watches",
    price: 4299,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Urban Denim Jacket",
    category: "Jackets",
    price: 4799,
    tag: "NEW IN",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Essential Cotton Shirt",
    category: "Shirts",
    price: 1899,
    tag: "EVERYDAY",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Street Style Trainers",
    category: "Shoes",
    price: 3999,
    tag: "TRENDING",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Minimal Silver Watch",
    category: "Watches",
    price: 2999,
    tag: "JUST IN",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Warm Casual Jacket",
    category: "Jackets",
    price: 4599,
    tag: "LIMITED",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Relaxed Fit Shirt",
    category: "Shirts",
    price: 1599,
    tag: "GOOD PICK",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85"
  }
];

let activeFilter = "All";
let cart = [];

const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

const money = value => "Rs. " + value.toLocaleString("en-PK");

function renderProducts() {
  const search = document.getElementById("searchInput").value
    .toLowerCase().trim();

  let list = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(search) ||
     p.category.toLowerCase().includes(search))
  );

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  grid.innerHTML = list.length
    ? list.map(p => `
      <article class="product-card">
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <span class="product-tag">${p.tag}</span>
          <button class="add-btn" data-add="${p.id}">
            ADD TO BAG +
          </button>
        </div>
        <div class="product-info">
          <div>
            <p class="product-category">${p.category}</p>
            <p class="product-name">${p.name}</p>
          </div>
          <p class="product-price">${money(p.price)}</p>
        </div>
      </article>
    `).join("")
    : '<p class="empty-results">No products found.</p>';
}

function renderCart() {
  document.getElementById("cartCount").textContent =
    cart.reduce((n, item) => n + item.qty, 0);

  document.getElementById("cartTotal").textContent =
    money(cart.reduce((n, item) => n + item.price * item.qty, 0));

  document.getElementById("cartItems").innerHTML =
    cart.length
      ? cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="">
          <div>
            <b>${item.name}</b>
            <small>${money(item.price)} × ${item.qty}</small>
            <br>
            <button class="remove-item" data-remove="${item.id}">
              Remove
            </button>
          </div>
          <strong>${money(item.price * item.qty)}</strong>
        </div>
      `).join("")
      : '<p class="empty-cart">Your bag is waiting for something nice.</p>';
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => {
    el.classList.remove("show");
  }, 1800);
}

// Add products to cart
grid.addEventListener("click", e => {
  const id = Number(e.target.dataset.add);
  if (!id) return;

  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  toast("Added to your bag");
});

// Remove products from cart
document.getElementById("cartItems").addEventListener("click", e => {
  const id = Number(e.target.dataset.remove);
  if (!id) return;

  cart = cart.filter(p => p.id !== id);
  renderCart();
});

// Category filters
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;

  activeFilter = btn.dataset.filter;

  document.querySelectorAll(".filter").forEach(b => {
    b.classList.toggle("active", b === btn);
  });

  renderProducts();
});

// Navigation category links
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.categoryLink;

    document.querySelectorAll(".filter").forEach(b => {
      b.classList.toggle(
        "active",
        b.dataset.filter === activeFilter
      );
    });

    renderProducts();
    document.getElementById("mainNav").classList.remove("open");
  });
});

// Sorting
document.getElementById("sortSelect")
  .addEventListener("change", renderProducts);

// Searching
document.getElementById("searchInput")
  .addEventListener("input", renderProducts);

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchRow").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

// Cart controls
document.getElementById("cartToggle")
  .addEventListener("click", openCart);

document.getElementById("closeCart")
  .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// Mobile menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Checkout demo
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    toast("Your bag is empty");
    return;
  }

  alert(
    "Thanks for shopping at Apna Bazar! " +
    "This is a demo checkout."
  );
});

// Start website
renderProducts();
renderCart();
