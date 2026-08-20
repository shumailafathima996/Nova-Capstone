// js/pages/notFound.js

export async function renderNotFound() {
  const app = document.getElementById("app");
  app.innerHTML =
    '<div class="container not-found">' +
      "<h1>Page not found</h1>" +
      '<p>There\'s nothing at this address.</p>' +
      '<a href="/" data-link class="btn btn-primary">Back to shop</a>' +
    "</div>";
}
