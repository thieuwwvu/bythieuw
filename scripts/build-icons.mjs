// Tạo lại icon từ logo 01 (DESIGN.md mục 1): node scripts/build-icons.mjs
// Cần Playwright có sẵn trên máy. Không thuộc quy trình build, các file kết quả đã được commit.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");

const mark = ({ path, width, dot }) =>
  `<path d="${path}" fill="none" stroke="#fafafa" stroke-width="${width}" stroke-linejoin="round"/>` +
  `<circle cx="${dot[0]}" cy="${dot[1]}" r="${dot[2]}" fill="#60a5fa"/>`;
const svg = (viewBox, radius, content) => {
  const [x, y, size] = viewBox;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${radius}" fill="#101112"/>${content}</svg>`;
};

// Hình học đã duyệt, chấm xanh lớn hơn một chút để còn rõ ở cỡ nhỏ.
const standard = mark({
  path: "M76 18V76H100C135 76 135 36 103 36H89",
  width: 11,
  dot: [141, 75, 8],
});
// Bản 16px riêng (R18): nét bám lưới điểm ảnh, khe chữ b rộng hơn, chấm lớn hơn.
const tiny = svg([0, 0, 16], 3, mark({ path: "M4 2.5V12H7.5C11.2 12 11.2 6 7.5 6H6.5", width: 2, dot: [13, 12, 1.6] }));

const icon = svg([56, -4, 104], 20, standard);
const touch = svg([44, -16, 128], 0, standard);

const browser = await chromium.launch();
const page = await browser.newPage();
const png = async (source, size) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${source}`,
  );
  return page.screenshot({ omitBackground: true });
};

const images = [
  [16, await png(tiny, 16)],
  [32, await png(icon, 32)],
  [48, await png(icon, 48)],
];
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach(([size, data], i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(size, at);
  header.writeUInt8(size, at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(data.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += data.length;
});

writeFileSync("public/favicon.ico", Buffer.concat([header, ...images.map(([, data]) => data)]));
writeFileSync("public/brand/icon.svg", icon + "\n");
writeFileSync("public/brand/apple-touch-icon.png", await png(touch, 180));
await browser.close();
