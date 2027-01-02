import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import sharp from "sharp";
import { posts } from "@/config/posts";
import { projectImage, projects } from "@/config/projects";
import { site } from "@/config/site";
import { postContent } from "@/content/journal";
import { locales, pageKeys, type Locale } from "@/i18n/routing";
import { ogSize } from "@/lib/og-image";

/**
 * Ảnh xem trước khi dán link lên Facebook, Zalo... Tạo lúc build cho mọi trang, dự án và bài viết,
 * chỉ dùng câu chữ và ảnh đã duyệt. Thêm dự án mới thì ảnh tự có, không cần làm gì thêm.
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    [...pageKeys, ...projects.map(({ slug }) => slug), ...posts.map(({ slug }) => slug)].map((name) => ({ locale, file: `${name}.png` })),
  );

// Bộ tạo ảnh không đọc được biến CSS, nên chép giá trị Light Mode từ src/styles/tokens.css.
const color = { background: "#fafafa", primary: "#101112", secondary: "#52525b", border: "#e4e4e7", accent: "#2563eb" };

// Bộ tạo ảnh không đọc được woff2, nên dùng bản ttf gộp từ hai phần latin và vietnamese trong public/fonts.
const fonts = Promise.all(
  ([600, 700] as const).map(async (weight) => ({
    name: "Be Vietnam Pro",
    weight,
    data: await readFile(join(process.cwd(), `src/assets/og/be-vietnam-pro-${weight}.ttf`)),
  })),
);

async function content(locale: Locale, name: string) {
  const t = await getTranslations({ locale });
  const page = pageKeys.find((key) => key === name);
  if (page === "home") return { label: t("brand.tagline"), title: t("brand.message") };
  if (page) return { label: t(`nav.${page}`), title: t(`${page}.title`) };

  const post = posts.find(({ slug }) => slug === name);
  if (post) return { label: t("nav.journal"), title: postContent[post.slug][locale].title };

  const project = projects.find(({ slug }) => slug === name)!;
  // Ảnh chụp điện thoại đặt bên phải. Hình minh họa khổ ngang có chữ nhỏ nên không dùng.
  const screen = project.illustrations ? undefined : project.cover[0];
  // Bộ tạo ảnh không đọc được webp. sharp đi kèm Next.js, không phải thư viện thêm mới.
  const image = screen && (await sharp(join(process.cwd(), "public", projectImage(project, screen))).png().toBuffer());
  return {
    label: `${project.group} · ${project.statusLabel ?? project.status}`,
    title: t(`cases.${project.slug}.title` as `cases.${typeof project.slug}.title`),
    image: image && `data:image/png;base64,${image.toString("base64")}`,
  };
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[locale]/[file]">) {
  const { locale, file } = await params;
  const { label, title, image } = await content(locale as Locale, file.replace(/\.png$/, ""));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: color.background,
          color: color.primary,
          fontFamily: "Be Vietnam Pro",
          fontWeight: 600,
        }}
      >
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: -1.5 }}>
            {site.name}
            <span style={{ color: color.accent }}>.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, color: color.accent }}>{label}</div>
            <div style={{ marginTop: 20, fontSize: image ? 56 : 66, fontWeight: 700, lineHeight: 1.2, textWrap: "balance" }}>
              {title}
            </div>
          </div>
          <div style={{ fontSize: 28, color: color.secondary }}>{new URL(site.url).host}</div>
        </div>
        {image && (
          <div style={{ display: "flex", width: 400, paddingTop: 72, paddingRight: 72, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={image} width={328} height={607} style={{ borderRadius: 24, border: `2px solid ${color.border}` }} />
          </div>
        )}
      </div>
    ),
    { ...ogSize, fonts: await fonts },
  );
}
