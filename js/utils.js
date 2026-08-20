// js/utils.js
// Small shared helpers used across pages.

export function formatPrice(value) {
  return "$" + Number(value).toFixed(2);
}

export function debounce(fn, delay = 250) {
  let timer;
  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

export function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

export function renderLoading(container, message = "Loading…") {
  container.innerHTML =
    '<div class="state-message"><span class="spinner" aria-hidden="true"></span>' +
    escapeHtml(message) +
    "</div>";
}

export function renderError(container, message) {
  container.innerHTML =
    '<div class="error-message" role="alert">' + escapeHtml(message) + "</div>";
}
