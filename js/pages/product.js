// js/pages/product.js
import { fetchProductById } from "../api.js";
import { addItem } from "../store.js";
import { formatPrice, renderLoading, renderError, escapeHtml } from "../utils.js";

export async function renderProduct(params) {
  const app = document.getElementById("app");
  app.innerHTML = '<div class="container" id="product-container"></div>';
  const container = document.getElementById("product-container");
  renderLoading(container, "Loading product…");

  let product;
  try {
    product = await fetchProductById(params.id);
  } catch (err) {
    renderError(container, err.message || "Couldn't load this product.");
    return;
  }

  let qty = 1;

  container.innerHTML =
    '<p class="breadcrumb"><a href="/" data-link>Shop</a> / ' + escapeHtml(product.category) + "</p>" +
    '<div class="product-detail">' +
      '<div class="detail-image">' +
        '<img src="' + product.image + '" alt="' + escapeHtml(product.title) + '" loading="lazy" decoding="async">' +
      "</div>" +
      '<div class="detail-info">' +
        '<span class="eyebrow">' + escapeHtml(product.category) + "</span>" +
        "<h1>" + escapeHtml(product.title) + "</h1>" +
        '<p class="product-rating">' +
          (product.rating && product.rating.rate
            ? "★ " + product.rating.rate.toFixed(1) + " · " + product.rating.count + " reviews"
            : "No ratings yet") +
        "</p>" +
        '<p class="detail-price">' + formatPrice(product.price) + "</p>" +
        '<p class="detail-desc">' + escapeHtml(product.description) + "</p>" +
        '<div class="detail-actions">' +
          '<div class="qty-stepper">' +
            '<button type="button" id="qty-decrease" aria-label="Decrease quantity">−</button>' +
            '<span id="qty-value">1</span>' +
            '<button type="button" id="qty-increase" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<button type="button" id="add-to-cart" class="btn btn-accent">Add to cart</button>' +
        "</div>" +
        '<p class="add-confirm" id="add-confirm" role="status"></p>' +
      "</div>" +
    "</div>";

  const qtyValueEl = document.getElementById("qty-value");
  const confirmEl = document.getElementById("add-confirm");

  document.getElementById("qty-decrease").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyValueEl.textContent = String(qty);
  });
  document.getElementById("qty-increase").addEventListener("click", () => {
    qty = qty + 1;
    qtyValueEl.textContent = String(qty);
  });

  document.getElementById("add-to-cart").addEventListener("click", () => {
    addItem(product, qty);
    confirmEl.textContent = qty + " × " + product.title + " added to cart.";
    setTimeout(() => {
      confirmEl.textContent = "";
    }, 2500);
  });
}
