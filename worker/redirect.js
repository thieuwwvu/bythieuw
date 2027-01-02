/**
 * Chuyển hướng 301 từ địa chỉ cũ và www sang tên miền chính, giữ nguyên đường dẫn.
 * Địa chỉ khác, gồm bản xem thử của Pull Request, được trả file tĩnh như bình thường.
 */
const mainHost = "bythieuw.com";
const oldHosts = new Set(["www.bythieuw.com", "bythieuw.vthieu2204.workers.dev"]);

const worker = {
  fetch(request, env) {
    const url = new URL(request.url);
    if (!oldHosts.has(url.hostname)) return env.ASSETS.fetch(request);
    url.protocol = "https:";
    url.host = mainHost;
    return Response.redirect(url.href, 301);
  },
};

export default worker;
