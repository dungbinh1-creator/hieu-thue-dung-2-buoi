// Chuyển ketoanthue.wifinance.com.vn -> wifinance.com.vn/ke-toan-thue/ (301, giữ đường dẫn + tham số).
// Sếp duyệt 30/11/2026 (gộp landing về tên miền chính, phương án B).
// - Không chuyển /api/* (giữ nguyên cho máy gọi thẳng).
// - Không chuyển khi yêu cầu đến từ Worker gộp landing (header x-wifinance-proxy), tránh vòng lặp.
// - Tên miền *.pages.dev giữ nguyên để xem thử.
// Quay đầu: xóa file này rồi deploy lại.
const OLD_HOST = "ketoanthue.wifinance.com.vn";
const NEW_BASE = "https://wifinance.com.vn/ke-toan-thue";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const fromProxy = context.request.headers.get("x-wifinance-proxy");
  if (url.hostname === OLD_HOST && !fromProxy && !url.pathname.startsWith("/api/")) {
    return Response.redirect(NEW_BASE + url.pathname + url.search, 301);
  }
  return context.next();
}
