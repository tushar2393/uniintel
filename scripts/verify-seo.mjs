// Checks the static export in out/ against the SEO spec. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const SITE = "https://uniintel.org";
const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const pages = walk(OUT)
  .filter((f) => f.endsWith(".html"))
  .filter((f) => !/404\.html$|_not-found\.html$/.test(f));

const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => m[1],
);
const indexable = new Set();

for (const file of pages) {
  const rel = relative(OUT, file)
    .replace(/\.html$/, "")
    .replace(/\/index$/, "");
  const path = rel === "index" || rel === "" ? "/" : `/${rel}`;
  const html = readFileSync(file, "utf8");
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (!noindex) indexable.add(`${SITE}${path === "/" ? "/" : path}`);

  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  if (!title) fail(path, "missing <title>");
  else if (title.length > 60)
    fail(path, `title is ${title.length} chars: ${title}`);

  const desc = decode(
    html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "",
  );
  if (!desc) fail(path, "missing meta description");
  else if (desc.length > 155) fail(path, `description is ${desc.length} chars`);

  const canon = [...html.matchAll(/<link rel="canonical" href="(.*?)"/g)].map(
    (m) => m[1],
  );
  if (canon.length !== 1) fail(path, `${canon.length} canonical links`);
  else if (!canon[0].startsWith(SITE))
    fail(path, `canonical not absolute https: ${canon[0]}`);
  else if (canon[0].replace(/\/$/, "") !== `${SITE}${path === "/" ? "" : path}`)
    fail(path, `canonical ${canon[0]} is not self-referencing`);

  if (/<meta name="keywords"/.test(html)) fail(path, "has meta keywords");
  if (!/<html lang="en"/.test(html)) fail(path, "missing html lang=en");
  for (const prop of ["og:title", "og:description", "og:url", "og:image"])
    if (!html.includes(`property="${prop}"`)) fail(path, `missing ${prop}`);
  if (!html.includes('name="twitter:card" content="summary_large_image"'))
    fail(path, "missing twitter summary_large_image");

  const h1s = (html.match(/<h1[ >]/g) ?? []).length;
  if (h1s !== 1) fail(path, `${h1s} <h1> elements`);

  const bodyText = decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " "),
  );
  if (!noindex && words(bodyText) < 150)
    fail(path, `only ${words(bodyText)} words of body text in raw HTML`);

  const blocks = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];
  const types = [];
  for (const [, raw] of blocks) {
    try {
      const data = JSON.parse(raw.replace(/\\u003c/g, "<"));
      for (const node of data["@graph"] ?? [data]) {
        types.push(node["@type"]);
        if (node["@type"] === "FAQPage")
          for (const q of node.mainEntity) {
            const n = words(q.acceptedAnswer.text);
            if (n > 80) fail(path, `FAQ answer is ${n} words: ${q.name}`);
            const visible = bodyText.replace(/\s+/g, " ");
            if (!visible.includes(q.name.replace(/\s+/g, " ")))
              fail(path, `FAQ question not visible: ${q.name}`);
          }
        if (/price/i.test(JSON.stringify(node)))
          fail(path, "price field in JSON-LD");
      }
    } catch (e) {
      fail(path, `invalid JSON-LD: ${e.message}`);
    }
  }
  if (!noindex && path !== "/" && !types.includes("BreadcrumbList"))
    fail(path, "missing BreadcrumbList");

  const summary = html.match(
    /<p class="text-pretty text-lg leading-8 text-foreground sm:text-xl">(.*?)<\/p>/,
  )?.[1];
  if (summary) {
    const n = words(decode(summary));
    if (n < 40 || n > 60)
      fail(path, `answer-first summary is ${n} words (want 40-60)`);
  }

  if (path.startsWith("/resources/")) {
    const answers = [
      ...html.matchAll(/<p data-answer="true" class="[^"]*">(.*?)<\/p>/g),
    ];
    const h2s = (html.match(/<h2[ >]/g) ?? []).length;
    if (answers.length === 0)
      fail(path, "article has no answer-first paragraphs");
    for (const [, a] of answers) {
      const n = words(decode(a));
      if (n < 40 || n > 60)
        fail(path, `article answer is ${n} words (want 40-60)`);
    }
    if (!/Last updated/.test(html)) fail(path, "missing visible Last updated");
    if (!/<time dateTime="/.test(html)) fail(path, "missing <time>");
    if (!/<a[^>]*href="\/about"[^>]*>Tushar Khandelwal<\/a>/.test(html))
      fail(path, "byline does not link to /about");
    if (!/<table/.test(html) && !/<ol/.test(html) && !/<ul/.test(html))
      fail(path, "no table, list, or steps");
    if (!types.includes("Article")) fail(path, "missing Article JSON-LD");
    if (h2s < answers.length) fail(path, "fewer H2s than answers");
  }

  if (/\$\s?\d|\bprice\b|pricing/i.test(bodyText))
    fail(path, "mentions a price");
  console.log(
    `${noindex ? "noindex " : "index   "} ${path.padEnd(42)} ${words(bodyText)} words  [${types.join(", ")}]`,
  );
}

for (const url of indexable)
  if (!sitemapUrls.includes(url)) fail("sitemap", `missing ${url}`);
for (const url of sitemapUrls)
  if (!indexable.has(url))
    fail("sitemap", `lists non-indexable or missing page ${url}`);
if (!/<lastmod>/.test(sitemap)) fail("sitemap", "no <lastmod>");

const robots = readFileSync(join(OUT, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`))
  fail("robots.txt", "no Sitemap line");
if (/Content-Signal:/i.test(robots))
  fail(
    "robots.txt",
    "app copy must not set Content-Signal (Cloudflare owns it)",
  );
if (
  [...robots.matchAll(/^User-agent:\s*(.*)$/gim)].some(
    ([, agent]) => agent.trim() !== "*",
  )
)
  fail(
    "robots.txt",
    "app copy must not add per-bot rules (Cloudflare owns them)",
  );

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `\nOK: ${pages.length} pages checked, ${sitemapUrls.length} in sitemap.`,
);
