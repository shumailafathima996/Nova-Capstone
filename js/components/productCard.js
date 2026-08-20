// js/components/productCard.js
// Builds one product card DOM node from a product object.

import { formatPrice, escapeHtml } from "../utils.js";

export function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const rating = product.rating || {};
  const ratingText = rating.rate
    ? "★ " + rating.rate.toFixed(1) + " (" + (rating.count || 0) + ")"
    : "No ratings yet";

  card.innerHTML =
    '<a class="product-thumb-link" href="/product/' + product.id + '" data-link>' +
      '<div class="product-thumb">' +
        '<img src="' + product.image + '" alt="' + escapeHtml(product.title) + '" loading="lazy" decoding="async">' +
      "</div>" +
    "</a>" +
    '<div class="product-info">' +
      '<span class="product-category">' + escapeHtml(product.category) + "</span>" +
      '<a href="/product/' + product.id + '" data-link>' +
        '<h3 class="product-title">' + escapeHtml(product.title) + "</h3>" +
      "</a>" +
      '<span class="product-rating">' + ratingText + "</span>" +
      '<div class="product-footer">' +
        '<span class="product-price">' + formatPrice(product.price) + "</span>" +
        '<button type="button" class="btn btn-primary btn-sm add-to-cart-btn" data-id="' + product.id + '">Add</button>' +
      "</div>" +
    "</div>";

  return card;
}
