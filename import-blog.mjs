// Run from the root of vite-react-template, while WordPress is still live:  node import-blog.mjs
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const site = "https://www.astutefma.com";
const own = /https?:\/\/(www\.)?astutefma\.com(?=\/)/g;

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response;
}

const posts = [];
for (let page = 1, pages = 1; page <= pages; page++) {
  const response = await get(`${site}/wp-json/wp/v2/posts?per_page=100&page=${page}&_embed`);
  pages = Number(response.headers.get("x-wp-totalpages") ?? 1);
  posts.push(...(await response.json()));
}
console.log(`Found ${posts.length} posts.`);

await mkdir("public/blog/media", { recursive: true });
await copyFile("node_modules/@fontsource-variable/karla/files/karla-latin-wght-normal.woff2", "public/blog/karla.woff2");

const saved = new Map();
const failed = [];
async function image(src) {
  const url = new URL(src.replaceAll("&amp;", "&").replaceAll("&#038;", "&"), site);
  if (!saved.has(url.href)) {
    try {
      const data = Buffer.from(await (await get(url.href)).arrayBuffer());
      const name = `${saved.size + 1}-${url.pathname.split("/").pop().replace(/[^\w.-]/g, "-")}`;
      await writeFile(`public/blog/media/${name}`, data);
      saved.set(url.href, `/blog/media/${name}`);
    } catch (error) {
      failed.push(`${url.href} (${error.message})`);
      return "";
    }
  }
  return saved.get(url.href);
}

async function clean(html) {
  let out = html
    .replace(/<(script|style|iframe|form|noscript)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/\s(style|class|id|srcset|sizes|data-[\w-]+|on\w+)=("[^"]*"|'[^']*')/gi, "");
  for (const [, src] of [...out.matchAll(/<img[^>]*?\ssrc="([^"]+)"/gi)]) {
    const local = await image(src);
    if (local) out = out.replaceAll(`src="${src}"`, `src="${local}"`);
  }
  return out.replace(/href="https?:\/\/(www\.)?astutefma\.com\//g, 'href="/');
}

const date = (value) => new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const page = (title, path, body) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Astute</title>
<link rel="canonical" href="${site}${path}">
<link rel="stylesheet" href="/blog/blog.css">
</head>
<body>
<header><a href="/">Astute home</a> <a href="/astute-angle/">Astute Angle</a></header>
<main>
${body}
</main>
<footer>© Astute Independent Financial Management Associates LTD. <a href="mailto:info@astutefma.com">info@astutefma.com</a></footer>
</body>
</html>
`;

async function write(path, html) {
  await mkdir(`public${path}`, { recursive: true });
  await writeFile(`public${path}index.html`, html);
}

const cards = [];
const urls = [`${site}/`, `${site}/astute-angle/`];
for (const post of posts) {
  const path = new URL(post.link).pathname.replace(/\/?$/, "/");
  if (!/^\/[\w%/-]+\/$/.test(path)) {
    failed.push(`${post.link} (unexpected address, skipped)`);
    continue;
  }
  const title = post.title.rendered;
  const media = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const cover = media ? await image(media) : "";
  const img = cover ? `<img src="${cover}" alt="">` : "";
  const time = `<time datetime="${post.date.slice(0, 10)}">${date(post.date)}</time>`;
  await write(path, page(title, path, `<article>\n<h1>${title}</h1>\n${time}\n${img}\n${await clean(post.content.rendered)}\n</article>`));
  cards.push(`<article>\n${img}\n${time}\n<h2><a href="${path}">${title}</a></h2>\n${post.excerpt.rendered.replace(own, "").replace(/<a\b[\s\S]*?<\/a>/gi, "")}\n</article>`);
  urls.push(site + path);
}
await write("/astute-angle/", page("Astute Angle", "/astute-angle/", `<h1>Astute Angle</h1>\n${cards.join("\n")}`));

await writeFile("public/blog/blog.css", `@font-face { font-family: Karla; src: url(karla.woff2) format("woff2"); font-weight: 200 800; font-display: swap; }
body { margin: 0; font: 17px/1.65 Karla, Arial, sans-serif; color: #435354; }
header, main, footer { max-width: 720px; margin: 0 auto; padding: 20px; }
header { display: flex; justify-content: space-between; }
h1, h2, h3 { color: #252c2d; line-height: 1.2; }
a { color: #1e2053; }
img { max-width: 100%; height: auto; border-radius: 10px; }
time { color: #158285; font-weight: 700; }
main > article + article { margin-top: 48px; }
table { display: block; overflow-x: auto; }
`);

await writeFile("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `<url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);

const home = "src/react-app/components/AstuteAngle.tsx";
await writeFile(home, (await readFile(home, "utf8")).replace(own, ""));

console.log(`Wrote ${cards.length} posts and ${saved.size} images.`);
if (failed.length) console.log(`Check these:\n${failed.join("\n")}`);
