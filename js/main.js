// js/main.js
// Application entry point: wires the router to each page module and
// keeps the navbar's cart badge in sync.

import { initRouter } from "./router.js";
import { initNavbar } from "./components/navbar.js";
import { renderHome } from "./pages/home.js";
import { renderProduct } from "./pages/product.js";
import { renderCart } from "./pages/cart.js";
import { renderNotFound } from "./pages/notFound.js";

initNavbar();

initRouter(
  [
    { path: "/", handler: renderHome },
    { path: "/product/:id", handler: renderProduct },
    { path: "/cart", handler: renderCart }
  ],
  { notFound: renderNotFound }
);
