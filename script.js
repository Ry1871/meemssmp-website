const meemsConfig = {
  storeGoal: { current: 0, target: 100 }
};

const featureData = [
  ["Competitive PvP", "Master the fight with a balanced, skill-forward combat experience.", "swords"],
  ["Economy System", "Trade, earn, and build your place in a player-driven economy.", "coin"],
  ["Custom Kits", "Choose the kit that matches your next move and play your way.", "kit"],
  ["Custom Crates", "Open curated rewards designed to make every unlock feel special.", "crate"],
  ["Community Events", "Take part in server-wide moments with rewards worth chasing.", "trophy"],
  ["Survival World", "Start fresh, make your mark, and find your corner of the world.", "world"],
  ["Constant Updates", "A living SMP shaped through improvements, new content, and care.", "bolt"]
];

const kitData = [
  ["Starter", "starter", "Every 24 hours", "kit", ["Diamond Helmet × 1", "Diamond Chestplate × 1", "Diamond Leggings × 1", "Diamond Boots × 1", "Diamond Sword × 1", "Diamond Pickaxe × 1", "Diamond Axe × 1", "Diamond Shovel × 1", "Steak × 32", "Torch × 64", "Cobblestone × 128", "Oak Planks × 64"]],
  ["Excavator", "excavator", "Every 3 days", "pick", ["Diamond Helmet × 1 · Protection II", "Diamond Chestplate × 1 · Protection II", "Diamond Leggings × 1 · Protection II", "Diamond Boots × 1 · Protection II", "Diamond Pickaxe × 1 · Efficiency V, Fortune III, Unbreaking III", "Diamond Pickaxe × 1 · Efficiency V, Silk Touch I, Unbreaking III", "Coal × 64", "Iron Block × 32", "Torch × 128", "Steak × 64", "Cobblestone × 256", "Stone × 128"]],
  ["Architect", "architect", "Every 3 days", "blocks", ["Diamond Helmet × 1 · Protection II", "Diamond Chestplate × 1 · Protection II", "Diamond Leggings × 1 · Protection II", "Diamond Boots × 1 · Protection II", "Diamond Pickaxe × 1 · Efficiency IV, Unbreaking III", "Diamond Axe × 1 · Efficiency IV, Unbreaking III", "Diamond Shovel × 1 · Efficiency IV, Unbreaking III", "Diamond Block × 192", "Iron Block × 192", "Gold Block × 192", "Oak Planks × 256", "Stone × 256", "Glass × 128", "White Concrete × 128", "Lantern × 64", "Sea Lantern × 32"]],
  ["Legend", "legend", "Every 5 days", "crown", ["Diamond Helmet × 1 · Protection IV, Unbreaking III", "Diamond Chestplate × 1 · Protection IV, Unbreaking III", "Diamond Leggings × 1 · Protection IV, Unbreaking III", "Diamond Boots × 1 · Protection IV, Feather Falling IV, Unbreaking III", "Diamond Sword × 1 · Sharpness IV, Unbreaking III", "Bow × 1 · Power V, Unbreaking III", "Arrow × 128", "Golden Apple × 32", "Ender Pearl × 16", "Potion × 8", "Potion × 8"]],
  ["Ultimate Champion", "ultimateChampion", "Every 7 days", "star", ["Netherite Helmet × 1 · Protection IV, Unbreaking III, Mending I", "Netherite Chestplate × 1 · Protection IV, Unbreaking III, Mending I", "Netherite Leggings × 1 · Protection IV, Unbreaking III, Mending I", "Netherite Boots × 1 · Protection IV, Feather Falling IV, Unbreaking III, Mending I", "Netherite Sword × 1 · Sharpness V, Unbreaking III, Mending I", "Netherite Axe × 1 · Efficiency V, Sharpness V, Unbreaking III, Mending I", "Netherite Pickaxe × 1 · Efficiency V, Fortune III, Unbreaking III, Mending I", "Mace × 1 · Breach IV, Unbreaking III, Mending I", "Mace × 1 · Density V, Unbreaking III, Mending I", "Bow × 1 · Power V, Infinity I, Unbreaking III", "Totem of Undying × 6", "Golden Apple × 64", "Enchanted Golden Apple × 1", "Ender Pearl × 32", "Steak × 64"]]
];

const crateData = [
  ["Starter Crate", "starterCrate", "$1.99"], ["Troll Crate", "trollCrate", "$3.49"], ["Miner Crate", "minerCrate", "$5.99"], ["Builder Crate", "builderCrate", "$5.99"], ["Ultimate Crate", "ultimateCrate", "$8.00"]
];

const icon = (name) => {
  const paths = {
    swords: '<path d="m5 4 14 14M15 4l4 4-5.5 5.5M9 20l-4-4 5.5-5.5M3.5 7.5 7 4l3 3-3.5 3.5-3-3Z"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-.7-1.4-1-2.5-1-1.3 0-2.4.6-2.4 1.7 0 2.5 4.9 1.1 4.9 3.8 0 1.1-1 1.8-2.5 1.8-1.3 0-2.3-.4-2.9-1.2M12 7v10"/>',
    kit: '<path d="M4 8h16v11H4zM7 8V5h10v3M4 12h16M10 12v2h4v-2"/>',
    crate: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    title: '<path d="M4 5h16M6 5l4 14M18 5l-4 14M8.5 14h7"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M9 17h6"/>',
    world: '<circle cx="12" cy="12" r="8"/><path d="M4.5 9h15M4.5 15h15M12 4c2 2.2 3 5 3 8s-1 5.8-3 8c-2-2.2-3-5-3-8s1-5.8 3-8Z"/>',
    bolt: '<path d="m13 2-8 12h6l-1 8 9-13h-6V2Z"/>',
    pick: '<path d="M5 5c4-3 10-3 14 0M12 7v13M6 4l4 5M18 4l-4 5"/>',
    blocks: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM9 14h6v6H9z"/>',
    shield: '<path d="M12 3 19 6v5c0 4.4-2.6 7-7 10-4.4-3-7-5.6-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    crown: '<path d="m4 8 4 4 4-7 4 7 4-4-2 10H6L4 8ZM6 21h12"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.8-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${paths[name] || paths.star}</svg>`;
};

document.querySelector("#feature-grid").innerHTML = featureData.map(([title, description, iconName], index) => `
  <article class="feature-card">
    <span class="feature-num">0${index + 1}</span>
    <div class="feature-icon">${icon(iconName)}</div>
    <h3>${title}</h3><p>${description}</p>
  </article>`).join("");

document.querySelector("#kit-grid").innerHTML = kitData.map(([title, key, cooldown, iconName, items], index) => `
  <article class="product-card ${index === 4 ? "featured" : ""}">
    ${index === 4 ? '<span class="signature-label">Server’s best kit</span>' : ""}
    <span class="price-badge">Kit</span>
    <div class="product-art"><span class="kit-tier">Kit · ${cooldown}</span><div class="kit-emblem">${icon(iconName)}</div></div>
    <h3>${title}</h3><p class="kit-count">${items.length} items · Claim ${cooldown.toLowerCase()}</p>
    <ul class="kit-items">${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    <button class="buy-button" type="button" data-cart-product="${key}" aria-label="Add ${title} kit to cart"><span>Add to cart</span><svg aria-hidden="true"><use href="#icon-arrow"></use></svg></button>
  </article>`).join("");

document.querySelector("#crate-grid").innerHTML = crateData.map(([title, key, price]) => `
  <article class="crate-card"><span class="crate-price">${price}</span><div class="crate-cube" aria-hidden="true"></div><h3>${title}</h3><button class="buy-button" type="button" data-cart-product="${key}" aria-label="Add ${title} to cart"><span>Add to cart</span><svg aria-hidden="true"><use href="#icon-arrow"></use></svg></button></article>`).join("");

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast("Server IP copied to clipboard.");
    } catch {
      showToast(`Server IP: ${value}`);
    }
  });
});

const productCatalog = Object.fromEntries([
  ...kitData.map(([title, key]) => [key, { title, type: "Kit" }]),
  ...crateData.map(([title, key, price]) => [key, { title, type: "Crate", price }])
]);
const cartKey = "meems-smp-cart";
let cart = (() => { try { return JSON.parse(localStorage.getItem(cartKey)) || {}; } catch { return {}; } })();
const cartPanel = document.querySelector("#cart-panel");
const cartToggle = document.querySelector(".cart-toggle");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartSummary = document.querySelector("#cart-summary");

function setCartOpen(open) {
  document.body.classList.toggle("cart-open", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
  cartToggle.setAttribute("aria-expanded", String(open));
}
function saveCart() { localStorage.setItem(cartKey, JSON.stringify(cart)); }
function renderCart() {
  const lines = Object.entries(cart).filter(([key, quantity]) => productCatalog[key] && quantity > 0);
  const totalItems = lines.reduce((total, [, quantity]) => total + quantity, 0);
  cartCount.textContent = totalItems;
  cartSummary.textContent = totalItems ? `${totalItems} ${totalItems === 1 ? "item" : "items"} selected.` : "Your cart is empty.";
  cartItems.innerHTML = lines.length ? lines.map(([key, quantity]) => {
    const product = productCatalog[key];
    return `<article class="cart-line"><div><span>${product.type}</span><h3>${product.title}</h3>${product.price ? `<p>${product.price}</p>` : ""}</div><div class="cart-controls"><button type="button" data-cart-change="${key}" data-change="-1" aria-label="Remove one ${product.title}">−</button><b>${quantity}</b><button type="button" data-cart-change="${key}" data-change="1" aria-label="Add one ${product.title}">+</button></div><button class="cart-remove" type="button" data-cart-remove="${key}" aria-label="Remove ${product.title} from cart">Remove</button></article>`;
  }).join("") : `<p class="cart-empty">Choose a kit or crate and it will appear here.</p>`;
  saveCart();
}
function updateCart(key, amount) {
  cart[key] = Math.max(0, (cart[key] || 0) + amount);
  if (cart[key] === 0) delete cart[key];
  renderCart();
}
document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-cart-product]");
  if (addButton) { updateCart(addButton.dataset.cartProduct, 1); setCartOpen(true); return; }
  const changeButton = event.target.closest("[data-cart-change]");
  if (changeButton) { updateCart(changeButton.dataset.cartChange, Number(changeButton.dataset.change)); return; }
  const removeButton = event.target.closest("[data-cart-remove]");
  if (removeButton) { delete cart[removeButton.dataset.cartRemove]; renderCart(); return; }
  if (event.target.closest("[data-cart-close]")) setCartOpen(false);
});
cartToggle.addEventListener("click", () => setCartOpen(!document.body.classList.contains("cart-open")));
document.querySelector("#cart-clear").addEventListener("click", () => { cart = {}; renderCart(); });

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
function closeMenu() { header.classList.remove("menu-open"); menuButton.setAttribute("aria-expanded", "false"); }
menuButton.addEventListener("click", () => { const open = header.classList.toggle("menu-open"); menuButton.setAttribute("aria-expanded", String(open)); });
nav.addEventListener("click", closeMenu);

const navLinks = [...document.querySelectorAll(".site-nav a")];
const navSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%" });
navSections.forEach((section) => navObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
}), { threshold: .08 });
document.querySelectorAll(".reveal, .feature-card, .product-card, .crate-card").forEach((element) => revealObserver.observe(element));

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 16), { passive: true });

function applyStoreGoal({ current, target }) {
  const safeCurrent = Math.max(0, Number(current) || 0);
  const safeTarget = Math.max(1, Number(target) || 100);
  document.querySelector("#goal-current").textContent = `$${safeCurrent.toLocaleString()}`;
  document.querySelector("#goal-target").textContent = `$${safeTarget.toLocaleString()}`;
  document.querySelector("#goal-progress").style.width = `${Math.min(100, (safeCurrent / safeTarget) * 100)}%`;
  document.querySelector(".progress-track").setAttribute("aria-label", `Store goal progress: ${safeCurrent} dollars of ${safeTarget} dollars`);
}

applyStoreGoal(meemsConfig.storeGoal);
renderCart();
