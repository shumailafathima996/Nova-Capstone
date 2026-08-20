// js/pages/home.js
import { fetchProducts, fetchCategories } from "../api.js";
import { addItem } from "../store.js";
import { createProductCard } from "../components/productCard.js";
import { debounce, renderLoading, renderError, escapeHtml } from "../utils.js";

let allProducts = [];
let activeCategory = "all";
let searchTerm = "";

export async function renderHome() {
  const app = document.getElementById("app");
  app.innerHTML =
    '<section class="hero container">' +
      '<span class="eyebrow">Nova · Curated goods</span>' +
      "<h1>Everyday things, chosen with more care than usual.</h1>" +
      "<p>A small, modular product catalog — built to demonstrate client-side routing, state management, and a live REST API, not to sell you anything real.</p>" +
    "</section>" +
    '<section class="container">' +
      '<div class="catalog-controls">' +
        '<div class="category-chips" id="category-chips" aria-label="Filter by category"></div>' +
        '<input type="search" id="search-input" class="search-box" placeholder="Search products…" aria-label="Search products">' +
      "</div>" +
      '<div id="catalog-status"></div>' +
      '<div class="product-grid" id="product-grid"></div>' +
    "</section>";

  const statusEl = document.getElementById("catalog-status");
  const gridEl = document.getElementById("product-grid");
  const chipsEl = document.getElementById("category-chips");
  const searchInput = document.getElementById("search-input");

  renderLoading(statusEl, "Loading products…");

  try {
    const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
    allProducts = products;
    statusEl.innerHTML = "";
    renderChips(chipsEl, categories);
    renderGrid(gridEl, statusEl);
  } catch (err) {
    renderError(statusEl, err.message || "Couldn't load products.");
  }

  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    activeCategory = chip.dataset.category;
    [...chipsEl.children].forEach((c) => c.classList.toggle("is-active", c === chip));
    renderGrid(gridEl, statusEl);
  });

  searchInput.value = searchTerm;
  searchInput.addEventListener(
    "input",
    debounce((e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      renderGrid(gridEl, statusEl);
    }, 200)
  );

  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart-btn");
    if (!btn) return;
    const product = allProducts.find((p) => String(p.id) === btn.dataset.id);
    if (!product) return;
    addItem(product, 1);
    const original = btn.textContent;
    btn.textContent = "Added ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 900);
  });
}

function renderChips(chipsEl, categories) {
  chipsEl.innerHTML = "";
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip is-active";
  all.dataset.category = "all";
  all.textContent = "All";
  chipsEl.appendChild(all);

  categories.forEach((cat) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.category = cat;
    chip.textContent = cat;
    chipsEl.appendChild(chip);
  });
}

function renderGrid(gridEl, statusEl) {
  let filtered = allProducts;

  if (activeCategory !== "all") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }
  if (searchTerm) {
    filtered = filtered.filter((p) => p.title.toLowerCase().includes(searchTerm));
  }

  gridEl.innerHTML = "";

  if (filtered.length === 0) {
    statusEl.innerHTML =
      '<div class="state-message">No products match "' + escapeHtml(searchTerm || activeCategory) + '".</div>';
    return;
  }

  statusEl.innerHTML = "";
  const fragment = document.createDocumentFragment();
  filtered.forEach((product) => fragment.appendChild(createProductCard(product)));
  gridEl.appendChild(fragment);
}
