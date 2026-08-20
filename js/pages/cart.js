// js/pages/cart.js
import { getItems, updateQty, removeItem, getSubtotal, clearCart } from "../store.js";
import { formatPrice, escapeHtml } from "../utils.js";

export async function renderCart() {
  const app = document.getElementById("app");
  app.innerHTML = '<div class="container" id="cart-container"></div>';
  const container = document.getElementById("cart-container");
  paint(container);

  // Attached once per page visit — innerHTML is rewritten on every paint(),
  // but this listener on the stable container node keeps working via delegation.
  container.addEventListener("click", function handler(e) {
    const row = e.target.closest(".cart-item");
    if (row) {
      const id = Number(row.dataset.id);
      const item = getItems().find((i) => i.id === id);
      if (e.target.closest(".qty-inc") && item) {
        updateQty(id, item.qty + 1);
        paint(container);
        return;
      }
      if (e.target.closest(".qty-dec") && item) {
        updateQty(id, item.qty - 1);
        paint(container);
        return;
      }
      if (e.target.closest(".cart-item-remove")) {
        removeItem(id);
        paint(container);
        return;
      }
    }
    if (e.target.closest("#checkout-btn")) {
      alert("This is a demo storefront — checkout isn't connected to real payment. Cart cleared to simulate a completed order.");
      clearCart();
      paint(container);
    }
  });
}

function paint(container) {
  const items = getItems();

  if (items.length === 0) {
    container.innerHTML =
      '<div class="empty-cart">' +
        '<h1>Your cart is empty</h1>' +
        '<p>Nothing added yet — go find something you like.</p>' +
        '<a href="/" data-link class="btn btn-primary">Back to shop</a>' +
      "</div>";
    return;
  }

  const itemsHtml = items
    .map(
      (item) =>
        '<div class="cart-item" data-id="' + item.id + '">' +
          '<div class="cart-item-thumb"><img src="' + item.image + '" alt="" loading="lazy"></div>' +
          "<div>" +
            '<div class="cart-item-title">' + escapeHtml(item.title) + "</div>" +
            '<div class="cart-item-price">' + formatPrice(item.price) + " each</div>" +
          "</div>" +
          '<div class="cart-item-controls">' +
            '<div class="qty-stepper">' +
              '<button type="button" class="qty-dec" aria-label="Decrease quantity">−</button>' +
              '<span>' + item.qty + "</span>" +
              '<button type="button" class="qty-inc" aria-label="Increase quantity">+</button>' +
            "</div>" +
            '<button type="button" class="cart-item-remove">Remove</button>' +
          "</div>" +
        "</div>"
    )
    .join("");

  const subtotal = getSubtotal();
  const shipping = subtotal > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  container.innerHTML =
    "<h1>Your cart</h1>" +
    '<div class="cart-layout">' +
      '<div class="cart-items">' + itemsHtml + "</div>" +
      '<aside class="cart-summary" aria-label="Order summary">' +
        '<div class="summary-row"><span>Subtotal</span><span>' + formatPrice(subtotal) + "</span></div>" +
        '<div class="summary-row"><span>Shipping</span><span>' + formatPrice(shipping) + "</span></div>" +
        '<div class="summary-total"><span>Total</span><span>' + formatPrice(total) + "</span></div>" +
        '<button type="button" class="btn btn-accent btn-block" id="checkout-btn">Checkout</button>' +
        '<p class="checkout-note">Demo only — no payment is processed.</p>' +
      "</aside>" +
    "</div>";
}
