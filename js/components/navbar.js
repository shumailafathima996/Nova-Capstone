// js/components/navbar.js
// Keeps the static cart badge in the header in sync with the cart store.

import { getCount, subscribe } from "../store.js";

export function initNavbar() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;

  function update() {
    badge.textContent = String(getCount());
  }

  update();
  subscribe(update);
}
