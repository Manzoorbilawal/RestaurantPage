import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const source = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const pages = [
  {
    file: "arrangement.html",
    path: "/arrangement",
    title: "Arrangement og mad til fest i Vejle | Retro House",
    description: "Bestil mad til fest, firmaaften eller arrangement hos Retro House på Vestergade 33C i Vejle. Send en forespørgsel, så kontakter vi jer.",
  },
  {
    file: "privatliv.html",
    path: "/privatliv",
    title: "Privatlivspolitik | Retro House",
    description: "Sådan behandler Retro House personoplysninger, når du besøger retrohouse.dk, kontakter os eller bestiller mad online.",
  },
  {
    file: "cookies.html",
    path: "/cookies",
    title: "Cookiepolitik | Retro House",
    description: "Cookiepolitik for Retro House: hvilke cookies hjemmesiden bruger, og hvordan du kan styre dem.",
  },
  {
    file: "handelsbetingelser.html",
    path: "/handelsbetingelser",
    title: "Handelsbetingelser | Retro House",
    description: "Handelsbetingelser for køb og bestilling af mad hos Retro House på Vestergade 33C i Vejle.",
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function render(page) {
  const url = `https://retrohouse.dk${page.path}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  return source
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`);
}

for (const page of pages) {
  fs.writeFileSync(path.join(dist, page.file), render(page));
}
