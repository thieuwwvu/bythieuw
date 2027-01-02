import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

/**
 * Luôn cho phép đọc trang, kể cả trước khi công bố: nếu chặn ở đây thì công cụ tìm kiếm
 * không thấy thẻ noindex. Việc chặn lập chỉ mục do site.indexable điều khiển.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.indexable && { sitemap: `${site.url}/sitemap.xml` }),
  };
}
