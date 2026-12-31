export const siteUrl = "https://retrohouse.dk";
export const defaultImage = `${siteUrl}/images/Menu/hero-menu/hero-burger.jpeg`;

export function normalizePath(path = "/") {
  let next = path || "/";
  if (next === "/index.html") return "/";
  if (next.length > 1 && next.endsWith("/")) next = next.slice(0, -1);
  return next;
}

export function absoluteUrl(path = "/") {
  const next = normalizePath(path);
  if (next === "/") return `${siteUrl}/`;
  return `${siteUrl}${next.startsWith("/") ? next : `/${next}`}`;
}

function upsertMeta(attr, key, content) {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export function applySeo({ title, description, path, image = defaultImage, robots = "index,follow" }) {
  const url = absoluteUrl(path);
  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", robots);
  upsertLink("canonical", url);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:image", image);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", image);
}
