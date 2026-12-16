import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const serverEntry = path.join(distDir, "server", "entry-server.js");
const templatePath = path.join(distDir, "index.html");

const {
  render,
  getSeoForPath,
  LEGACY_BLOG_REDIRECTS,
  PUBLIC_ROUTES,
} = await import(pathToFileURL(serverEntry).href);

const template = await readFile(templatePath, "utf8");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const jsonForHtml = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");

const verificationMeta = [
  process.env.GOOGLE_SITE_VERIFICATION
    ? `  <meta name="google-site-verification" content="${escapeHtml(process.env.GOOGLE_SITE_VERIFICATION)}" />`
    : "",
  process.env.BING_SITE_VERIFICATION
    ? `  <meta name="msvalidate.01" content="${escapeHtml(process.env.BING_SITE_VERIFICATION)}" />`
    : "",
]
  .filter(Boolean)
  .join("\n");

const renderHead = (seo) => {
  const articleMeta =
    seo.type === "article"
      ? `\n  <meta property="article:published_time" content="${escapeHtml(seo.publishedAt)}" />\n  <meta property="article:modified_time" content="${escapeHtml(seo.modifiedAt)}" />`
      : "";
  const structuredData = seo.structuredData
    .map(
      (item) =>
        `  <script type="application/ld+json" data-seo-jsonld="true">${jsonForHtml(item)}</script>`,
    )
    .join("\n");

  return `<!--seo-start-->
  <meta name="description" content="${escapeHtml(seo.description)}" />
  <meta name="robots" content="${escapeHtml(seo.robots)}" />
${verificationMeta}
  <link rel="canonical" href="${escapeHtml(seo.canonical)}" />
  <meta property="og:type" content="${escapeHtml(seo.type)}" />
  <meta property="og:site_name" content="47 Accountants" />
  <meta property="og:title" content="${escapeHtml(seo.title)}" />
  <meta property="og:description" content="${escapeHtml(seo.description)}" />
  <meta property="og:url" content="${escapeHtml(seo.canonical)}" />
  <meta property="og:image" content="${escapeHtml(seo.image)}" />${articleMeta}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
  <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
  <meta name="twitter:image" content="${escapeHtml(seo.image)}" />
  <title>${escapeHtml(seo.title)}</title>
${structuredData}
  <!--seo-end-->`;
};

// Eagerly load the route CSS that Vite otherwise discovers only after React starts.
const manifestPath = path.join(distDir, ".vite", "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const screenNames = {
  "/": "Home",
  "/404": "NotFound",
  "/solutions/for-businesses": "ForBusinessesPage",
  "/solutions/outsource-workload": "WorkloadOutsourcingPage",
};
function pageTemplate(route) {
  const name = screenNames[route] ??
    (route.startsWith("/services/") ? "ServiceDetailPage" :
      route.startsWith("/industries/") ? "IndustryDetail" :
      route === "/tools" || route.startsWith("/tools/") ? "Tools" :
      route.startsWith("/team/") ? "TeamProfile" :
      route.startsWith("/blog/") ? "BlogDetail" :
        route.slice(1).replace(/(^|-)([a-z])/g, (_, prefix, letter) => letter.toUpperCase()));
  const styles = new Set();
  const modules = new Set();
  const visited = new Set(["index.html"]);
  function addStyles(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error("Missing Vite entry for " + key);
    chunk.imports?.forEach(addStyles);
    if (chunk.file.endsWith(".js") && !template.includes('href="/' + chunk.file + '"')) modules.add(chunk.file);
    chunk.css?.forEach(file => styles.add(file));
  }
  addStyles("src/screen/" + name + ".tsx");
  const tags = [...styles].map(file => '  <link rel="stylesheet" href="/' + file + '">');
  return template.replace("</head>", [...tags, ...Array.from(modules, file => '  <link rel="modulepreload" href="/' + file + '">'), "</head>"].join("\n"));
}

const pageOutputPath = (routePath) => {
  if (routePath === "/") return path.join(distDir, "index.html");
  return path.join(distDir, routePath.slice(1), "index.html");
};

const writeRoute = async (routePath) => {
  const seo = getSeoForPath(routePath);
  const markup = render(new URL(seo.canonical).pathname);
  const html = pageTemplate(routePath)
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, renderHead(seo))
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  const outputPath = pageOutputPath(routePath);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
};

for (const route of PUBLIC_ROUTES) {
  await writeRoute(route.path);
}

const notFoundSeo = getSeoForPath("/404");
const notFoundHtml = pageTemplate("/404")
  .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, renderHead(notFoundSeo))
  .replace('<div id="root"></div>', `<div id="root">${render("/404")}</div>`);
await writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");

const sitemapEntries = PUBLIC_ROUTES.map(
  (route) => `  <url>
    <loc>${getSeoForPath(route.path).canonical}</loc>${route.lastModified ? `\n    <lastmod>${route.lastModified}</lastmod>` : ""}
    <changefreq>${route.changeFrequency}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`,
).join("\n");

await writeFile(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`,
  "utf8",
);

const redirectsPath = path.join(distDir, "_redirects");
const redirectsSource = await readFile(redirectsPath, "utf8");
const fallbackIndex = redirectsSource.search(/^\/\*\s+/m);
const redirectPreamble =
  fallbackIndex >= 0 ? redirectsSource.slice(0, fallbackIndex).trimEnd() : redirectsSource.trimEnd();
const redirectFallback =
  fallbackIndex >= 0 ? redirectsSource.slice(fallbackIndex).trim() : "/* /404.html 404";
const legacyRedirectLines = LEGACY_BLOG_REDIRECTS.map(
  ({ from, to }) => `${from}  ${to}  301!`,
).join("\n");

await writeFile(
  redirectsPath,
  `${redirectPreamble}\n\n# Consolidated synthetic article URLs\n${legacyRedirectLines}\n\n${redirectFallback}\n`,
  "utf8",
);

await rm(manifestPath);
await rm(path.join(distDir, "server"), { recursive: true, force: true });

console.log(`Pre-rendered ${PUBLIC_ROUTES.length} canonical routes plus 404.html.`);
