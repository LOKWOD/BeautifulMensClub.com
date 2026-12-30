import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";

const root = process.cwd();
const htmlFiles = readdirSync(root).filter((name) => name.endsWith(".html")).sort();
const scriptFiles = readdirSync(join(root, "scripts")).filter((name) => name.endsWith(".mjs")).sort();
const scriptText = new Map(scriptFiles.map((name) => [name, readFileSync(join(root, "scripts", name), "utf8")]));
const batchSources = new Map();
for (const name of scriptFiles.filter((file) => /^daily-pages-\d{4}-\d{2}-\d{2}\.mjs$/.test(file))) {
  const { dailyBatch } = await import(`./${name}`);
  for (const { slug } of dailyBatch?.pages || []) {
    if (!batchSources.has(slug)) batchSources.set(slug, []);
    batchSources.get(slug).push(`scripts/${name}`);
  }
}
const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
const library = readFileSync(join(root, "library.html"), "utf8");
const unescape = (value = "") => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const strip = (value = "") => unescape(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
const attr = (tag, name) => unescape(new RegExp(`(?:^|\\s)${name}=(["'])(.*?)\\1`, "is").exec(tag)?.[2] || "");

const libraryData = new Map();
for (const match of library.matchAll(/<a\b[^>]*\bdata-guide\b[^>]*>/gi)) {
  const tag = match[0];
  libraryData.set(attr(tag, "href"), {
    category: attr(tag, "data-category"),
    title: attr(tag, "data-title"),
    searchIntent: attr(tag, "data-keywords"),
  });
}

const hubs = new Set(["index.html", "style.html", "grooming.html", "fitness.html", "life.html", "standards.html", "library.html"]);
const inventory = htmlFiles.map((file) => {
  const html = readFileSync(join(root, file), "utf8");
  const lib = libraryData.get(file) || {};
  const title = strip((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "");
  const h1 = strip((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html) || [])[1] || "");
  const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
  const description = attr(meta.find((tag) => attr(tag, "name").toLowerCase() === "description") || "", "content");
  const canonicalTag = (/<link\b[^>]*rel=["']canonical["'][^>]*>/i.exec(html) || /<link\b[^>]*href=["'][^"']+["'][^>]*rel=["']canonical["'][^>]*>/i.exec(html) || [])[0] || "";
  const canonical = attr(canonicalTag, "href");
  const department = attr((/<body\b[^>]*>/i.exec(html) || [])[0] || "", "data-section") || lib.category || (hubs.has(file) ? basename(file, ".html") : "support");
  const published = attr(meta.find((tag) => attr(tag, "property").toLowerCase() === "article:published_time") || "", "content");
  const modified = attr(meta.find((tag) => attr(tag, "property").toLowerCase() === "article:modified_time") || "", "content");
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => ({ src: attr(match[0], "src"), alt: attr(match[0], "alt") }));
  const affiliatePlacements = [...html.matchAll(/<a\b[^>]*>/gi)].map((match) => match[0]).filter((tag) => /\bsponsored\b/i.test(attr(tag, "rel")) || /[?&]tag=beautifulmensclub-20\b/i.test(attr(tag, "href"))).map((tag) => ({ href: attr(tag, "href"), rel: attr(tag, "rel"), network: attr(tag, "data-affiliate-network") || "amazon" }));
  const citedSources = [...new Set([...html.matchAll(/<a\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>/gi)].map((match) => unescape(match[1])).filter((url) => !url.startsWith("https://beautifulmensclub.com") && !/amazon\.com/.test(url) && !/fonts\.(googleapis|gstatic)\.com/.test(url) && !/cloudflareinsights|workers\.dev/.test(url)))];
  const claimSections = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((match) => strip(match[1])).filter(Boolean);
  const literalSources = scriptFiles.filter((name) => scriptText.get(name).includes(`slug: "${file}"`) || scriptText.get(name).includes(`slug: '${file}'`)).map((name) => `scripts/${name}`);
  const sourceFiles = [...new Set([...(batchSources.get(file) || []), ...literalSources])];
  if (!sourceFiles.length) sourceFiles.push(file);
  return {
    slug: file,
    canonical,
    title,
    h1,
    department,
    angle: description,
    searchIntent: lib.searchIntent || "",
    published,
    modified,
    isHub: hubs.has(file),
    inLibrary: libraryData.has(file),
    inSitemap: canonical ? sitemap.includes(`<loc>${canonical}</loc>`) : false,
    affiliatePlacements,
    images,
    factualClaimInventory: { sectionHeadings: claimSections, citedSources },
    generatorOrSourceFiles: sourceFiles,
  };
});

const summary = {
  generatedAt: new Date().toISOString(),
  site: "https://beautifulmensclub.com",
  scope: "All root HTML pages, including Style, Grooming, Fitness, Life, Standards, Library, homepage and support/trust pages.",
  pageCount: inventory.length,
  departmentCounts: inventory.reduce((counts, page) => ({ ...counts, [page.department]: (counts[page.department] || 0) + 1 }), {}),
  libraryPageCount: inventory.filter((page) => page.inLibrary).length,
  sitemapPageCount: inventory.filter((page) => page.inSitemap).length,
  affiliatePlacementCount: inventory.reduce((count, page) => count + page.affiliatePlacements.length, 0),
  imagePlacementCount: inventory.reduce((count, page) => count + page.images.length, 0),
  pages: inventory,
};
writeFileSync(join(root, "content-inventory.json"), `${JSON.stringify(summary, null, 2)}\n`);
console.log(`Beautiful Men's Club inventory: ${summary.pageCount} HTML pages, ${summary.libraryPageCount} Library guides, ${summary.sitemapPageCount} sitemap entries.`);
