// Kiểm tra thư mục out/ sau khi build. Chạy: npm run check:export
import { existsSync, readFileSync } from "node:fs";

const locales = ["vi", "en"];
const slugsIn = (file) => [...readFileSync(file, "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
const pages = ["", "/services", "/projects", "/journal", "/about", "/contact"];
pages.push(...slugsIn("src/config/projects.ts").map((slug) => `/projects/${slug}`));
pages.push(...slugsIn("src/config/posts.ts").map((slug) => `/journal/${slug}`));
const errors = [];
const check = (ok, message) => ok || errors.push(message);
const read = (file) => {
  if (existsSync(`out/${file}`)) return readFileSync(`out/${file}`, "utf8");
  errors.push(`Thiếu file ${file}`);
  return "";
};
const tag = (html, pattern) => html.match(pattern)?.[1] ?? "";

/** Mỗi trang phải có ảnh xem trước riêng khi chia sẻ link, PNG 1200x630. */
const checkShareImage = (html, path) => {
  const url = tag(html, /<meta property="og:image" content="([^"]+)"/);
  const file = url && `out${new URL(url).pathname}`;
  if (!file || !existsSync(file)) return check(false, `${path}: thiếu ảnh xem trước khi chia sẻ link`);
  const png = readFileSync(file);
  check(png.toString("latin1", 1, 4) === "PNG" && png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, `${path}: ảnh xem trước phải là PNG 1200x630`);
  return file;
};
const shareImages = new Set();

const indexable = /indexable: true/.test(readFileSync("src/config/site.ts", "utf8"));
const sitemap = read("sitemap.xml");

for (const locale of locales) {
  const descriptions = new Set();
  for (const page of pages) {
    const path = `/${locale}${page}`;
    const html = read(`${path.slice(1)}.html`);
    if (!html) continue;
    check(html.includes(`<html lang="${locale}"`), `${path}: sai lang`);
    check(!/>(cases\.)[a-z-]+\.|="cases\./.test(html), `${path}: thiếu câu chữ của dự án`);
    check((html.match(/<h1[ >]/g) ?? []).length === 1, `${path}: phải có đúng một h1`);
    check(tag(html, /<title>([^<]+)</), `${path}: thiếu title`);
    const description = tag(html, /<meta name="description" content="([^"]+)"/);
    check(description, `${path}: thiếu description`);
    check(!descriptions.has(description), `${path}: trùng description`);
    descriptions.add(description);
    check(
      new URL(tag(html, /<link rel="canonical" href="([^"]+)"/) || "http://x").pathname === path,
      `${path}: sai canonical`,
    );
    for (const lang of [...locales, "x-default"])
      check(html.includes(`hrefLang="${lang}" href=`), `${path}: thiếu hreflang ${lang}`);
    check(/name="robots" content="noindex/.test(html) !== indexable, `${path}: sai noindex`);
    const image = checkShareImage(html, path);
    check(!shareImages.has(image), `${path}: trùng ảnh xem trước với trang khác`);
    shareImages.add(image);
    check(sitemap.includes(`${path}</loc>`) === indexable, `${path}: sai sitemap`);
  }
}

for (const file of ["404.html", "vi/404.html", "en/404.html"])
  check(/name="robots" content="noindex/.test(read(file)), `${file}: phải là noindex`);
check(!sitemap.includes("404"), "sitemap không được chứa trang 404");
checkShareImage(read("index.html"), "/");
read("robots.txt");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Bản build đạt: ${locales.length * pages.length} trang, 3 trang 404, ${indexable ? "mở" : "chặn"} lập chỉ mục.`);
