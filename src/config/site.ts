export const site = {
  name: "bythieuw",
  /**
   * Địa chỉ website, chỉ khai báo ở đây. Dùng cho canonical, hreflang và sitemap.
   */
  url: "https://bythieuw.com",
  /** Mở lập chỉ mục từ khi công bố V1 (P05). Đổi thành false để chặn lại. */
  indexable: true as boolean,
  /**
   * Mã xác minh Google Search Console. Công khai trong HTML, không phải bí mật. Xóa đi là mất xác minh.
   * Mã đầu cho địa chỉ workers.dev cũ (Google đi theo chuyển hướng để đọc), mã sau cho bythieuw.com.
   */
  googleVerification: [
    "6iZPcjrTm7Um5aBjZUqpiMNDLMIYsT8RW5pm_6VuNoY",
    "VK1GpXmwkT9hb8mUFMJRnfV8ArbE8dOqTVFqqcSWEMA",
  ],
  email: "vuthieu2204@gmail.com",
  facebook: "https://www.facebook.com/thieuwwvu/",
  github: "https://github.com/thieuwwvu/bythieuw",
} as const;
