// js/api.js
// All network access lives here. Every function is async/await with
// explicit error handling so pages never have to guess why a call failed.

const BASE_URL = "https://fakestoreapi.com";

const cache = {
  products: null,
  categories: null,
  byId: new Map()
};

async function request(path) {
  let response;
  try {
    response = await fetch(BASE_URL + path);
  } catch (networkError) {
    throw new Error("Couldn't reach the product catalog. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error("The catalog service returned an error (status " + response.status + ").");
  }

  try {
    return await response.json();
  } catch (parseError) {
    throw new Error("Received an unreadable response from the catalog service.");
  }
}

export async function fetchProducts() {
  if (cache.products) return cache.products;
  const data = await request("/products");
  cache.products = data;
  return data;
}

export async function fetchCategories() {
  if (cache.categories) return cache.categories;
  const data = await request("/products/categories");
  cache.categories = data;
  return data;
}

export async function fetchProductById(id) {
  if (cache.byId.has(id)) return cache.byId.get(id);
  const data = await request("/products/" + encodeURIComponent(id));
  if (!data || !data.id) {
    throw new Error("No product found with that ID.");
  }
  cache.byId.set(id, data);
  return data;
}
