export const site = {
  name: "bythieuw",
  /**
   * Địa chỉ website, chỉ khai báo ở đây. Dùng cho canonical, hreflang và sitemap.
   * TODO: thay bằng địa chỉ workers.dev thật sau lần deploy đầu tiên.
   */
  url: "https://bythieuw.example",
  /** Chỉ đổi thành true khi Owner công bố V1 (P05). */
  indexable: false as boolean,
  facebook: "https://www.facebook.com/thieuwwvu/",
  github: "https://github.com/thieuwwvu/bythieuw",
} as const;
