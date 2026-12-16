import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = "https://47accountants.com";
const live = process.argv.includes("--live");
const local = path => readFile("dist" + path, "utf8");
async function get(path, status = 200) {
  if (!live) return local(path.endsWith("/") ? path + "index.html" : path);
  const response = await fetch(origin + path, {
    redirect: "manual", signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, status, path + " returned " + response.status);
  return response.text();
}

const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const urls = locations(await get("/sitemap.xml"));
const pages = new Set(urls);
assert.ok(pages.has(origin + "/"));
assert.equal(pages.size, urls.length, "Duplicate sitemap entries");
if (live) assert.deepEqual(urls, locations(await local("/sitemap.xml")), "Deployed sitemap differs from build");
assert.ok((await get("/robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"));

const portraits = new Set();
const samples = new Set();
const titles = new Set();
const linked = new Set();
const anchors = new Set();
const fragments = new Set();
function verifyLink(value, source) {
  const target = new URL(value, source);
  if (target.origin !== origin) return;
  const destination = origin + target.pathname;
  assert.ok(pages.has(destination), source + " links to noncanonical " + value);
  if (target.hash) fragments.add(destination + target.hash);
  return destination;
}

for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  assert.match(pathname, /\/$/);
  if (live && pathname !== "/") {
    const alternate = await fetch(url.slice(0, -1), { redirect: "manual", signal: AbortSignal.timeout(15000) });
    assert.ok([301, 308].includes(alternate.status), "Expected permanent redirect to " + url);
    assert.equal(new URL(alternate.headers.get("location"), origin).href, url);
    await alternate.body?.cancel();
  }
  const html = await get(pathname);
  const navbar = html.match(/<nav\b[^>]*class="navbar[^"]*"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navbar, "Missing main navigation on " + url);
  assert.ok(navbar.includes('href="/contact/#booking-section"') && navbar.includes("Book Consultation"), "Missing booking link on " + url);
  assert.ok(navbar.includes('href="/quote/') && navbar.includes("Get a Custom Quote"), "Missing quote link on " + url);
  if (pathname === "/contact/") {
    for (const label of ["Email Us", "Call Us", "Book a Meeting", "Book via Calendly", "Send Us a Message"]) {
      assert.ok(html.includes(">" + label + "<"), "Missing contact option: " + label);
    }
  }
  const one = pattern => {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, url + " expected one " + pattern);
    return matches[0][1];
  };
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.equal(one(/<meta property="og:url" content="([^"]+)"/g), url);
  assert.match(one(/<meta name="robots" content="([^"]+)"/g), /^index,follow/);
  one(/<meta name="description" content="([^"]+)"/g);
  one(/<h1\b/g);
  const title = one(/<title>([^<]+)<\/title>/g);
  assert.ok(!titles.has(title), "Duplicate title " + title);
  titles.add(title);
  assert.ok(html.match(/rel="stylesheet"/g)?.length >= 2, "Missing route styles " + url);
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) anchors.add(url + "#" + id);
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (pathname === "/resources/" && /^\/samples\/[a-z-]+\.pdf$/.test(href)) {
      samples.add(href);
      assert.ok((await get(href)).startsWith("%PDF-"), "Invalid report " + href);
      continue;
    }
    const dest = verifyLink(href, url);
    if (dest && dest !== url) linked.add(dest);
  }
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.ok(blocks.length, "Missing structured data " + url);
  for (const [, json] of blocks) {
    const schema = JSON.parse(json, (_, value) => {
      if (typeof value === "string" && value.startsWith(origin)) {
        const path = value.slice(origin.length);
        if (/^\/assets\/teamMember[\w-]+\.webp$/.test(path)) portraits.add(path);
        else verifyLink(value, url);
      }
      return value;
    });
    if (schema["@id"]) anchors.add(schema["@id"]);
    if (schema["@type"] === "BreadcrumbList") assert.equal(schema.itemListElement.at(-1).item, url);
    if (schema["@type"] === "ProfilePage") {
      assert.equal(schema.mainEntity.url, url);
      assert.ok(html.includes(schema.mainEntity.name));
    }
    if (schema["@type"] === "BlogPosting") assert.equal(schema.mainEntityOfPage, url);
    if (schema["@type"] === "Service") assert.equal(schema.url, url);
  }
}
assert.equal(portraits.size, 6, "Expected six distinct team portraits");
for (const path of portraits) assert.ok((await get(path)).startsWith("RIFF"), "Invalid portrait " + path);
assert.equal(samples.size, 6, "Expected three sample reports and three fillable worksheets");
for (const page of pages) assert.ok(linked.has(page), "Orphan page " + page);
for (const fragment of fragments) assert.ok(anchors.has(fragment), "Missing anchor " + fragment);
const rules = await local("/_redirects");
assert.match(rules, /^\/\*\s+\/404\.html\s+404\s*$/m);
const redirects = [...rules.matchAll(/^(\/\S+)\s+(\/\S+)\s+301!/gm)];
assert.equal(new Set(redirects.map(m => m[1])).size, redirects.length);
assert.equal(redirects.filter(m => m[1].startsWith("/blog/")).length, 94);
for (const [, from, to] of redirects) {
  assert.ok(!pages.has(origin + from + "/"), "Redirect shadows page " + from);
  assert.ok(pages.has(origin + to), "Indirect redirect " + from + " -> " + to);
  if (live) {
    const response = await fetch(origin + from, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    assert.equal(response.status, 301, from);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + to, from);
    await response.body?.cancel();
  }
}
assert.match(await get(live ? "/seo-check-missing-47" : "/404.html", 404), /name="robots" content="noindex/);
console.log((live ? "Live" : "Build") + " SEO checks passed for " + pages.size + " pages, " + redirects.length + " redirects and 404.");
