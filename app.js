// Minimal SPA router using History API (for SEO-friendly paths)
const app = document.getElementById("app");

function el(tag, attrs={}, children=[]) {
  const node = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) node.setAttribute(k, v);
  for (const c of children) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  return node;
}

const routes = {
  "/": async () => {
    await new Promise(r => setTimeout(r, 600)); // simulate client-side rendering delay
    return el("div", { class: "card" }, [
      el("h2", {}, ["Home (JS-rendered)"]),
      el("p", {}, ["This content appears only after JavaScript runs. " +
                   "If Prerender is active, bots should see it server-side."]),
      el("p", {}, ["Current time: ", new Date().toISOString()])
    ]);
  },
  "/about": async () => {
    return el("div", { class: "card" }, [
      el("h2", {}, ["About"]),
      el("p", {}, ["Use curl with bot UAs to verify Prerender headers."]),
      el("pre", {}, [el("code", {}, ['curl -I -A "Googlebot" https://<your-domain>/about'])])
    ]);
  },
  "/posts": async () => {
    const wrap = el("div");
    wrap.appendChild(el("h2", {}, ["Posts (fetched via JSONPlaceholder)"]));
    const resp = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const posts = await resp.json();
    for (const p of posts) {
      wrap.appendChild(el("div", { class: "card" }, [
        el("h3", {}, [p.title]),
        el("p", {}, [p.body])
      ]));
    }
    return wrap;
  }
};

async function render(pathname) {
  const route = routes[pathname] ? pathname : "/";
  app.innerHTML = "<p>Rendering…</p>";
  const node = await routes[route]();
  app.innerHTML = "";
  app.appendChild(node);
  window.scrollTo(0,0);
}

function onLinkClick(e) {
  const a = e.target.closest("a[data-link]");
  if (!a) return;
  e.preventDefault();
  const url = new URL(a.href);
  history.pushState({}, "", url.pathname);
  render(url.pathname);
}

window.addEventListener("popstate", () => render(location.pathname));
window.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", onLinkClick);
  render(location.pathname);
});
