// js/router.js
// A small client-side router using the History API. Intercepts clicks on
// any [data-link] anchor, matches the path against registered routes
// (supporting :params), and re-renders without a full page reload.

let routes = [];
let notFoundHandler = null;

function pathToRegex(path) {
  return new RegExp(
    "^" + path.replace(/\//g, "\\/").replace(/:(\w+)/g, "([^/]+)") + "$"
  );
}

function paramNames(path) {
  const matches = path.match(/:(\w+)/g) || [];
  return matches.map((m) => m.slice(1));
}

function extractParams(route, match) {
  const names = paramNames(route.path);
  const params = {};
  names.forEach((name, i) => {
    params[name] = decodeURIComponent(match[i + 1]);
  });
  return params;
}

async function render() {
  const currentPath = window.location.pathname || "/";

  for (const route of routes) {
    const match = currentPath.match(pathToRegex(route.path));
    if (match) {
      const params = extractParams(route, match);
      window.scrollTo(0, 0);
      await route.handler(params);
      return;
    }
  }

  if (notFoundHandler) {
    await notFoundHandler();
  }
}

export function navigateTo(url) {
  window.history.pushState(null, null, url);
  render();
}

export function initRouter(routeTable, options = {}) {
  routes = routeTable;
  notFoundHandler = options.notFound || null;

  window.addEventListener("popstate", render);

  document.body.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (!link) return;
    // Allow modifier-clicks (open in new tab, etc.) to behave normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const href = link.getAttribute("href");
    if (href !== window.location.pathname) {
      navigateTo(href);
    }
  });

  render();
}
