/** Cụm từ trong tiêu đề không nên bị ngắt giữa hai dòng. Thêm cụm mới khi có tiêu đề mới. */
const phrases = [
  "câu chuyện",
  "công cụ",
  "công việc",
  "giải pháp",
  "giải quyết",
  "hiệu quả",
  "khám phá",
  "kiểm thử",
  "kinh doanh",
  "làm việc",
  "lời giải",
  "nhu cầu",
  "nội dung",
  "dự án",
  "quản lý",
  "quy trình",
  "tập trung vào",
  "thời gian",
  "thủ công",
  "thực tế",
  "tiếp cận",
  "triển khai",
  "truyền thông",
  "vấn đề",
];
const pattern = new RegExp(phrases.join("|"), "gi");

/** Giữ cụm từ trên cùng một dòng khi hiển thị. Chỉ đổi loại khoảng trắng, không đổi câu chữ đã duyệt. */
export function keepPhrases(text: string) {
  return text
    .replace(pattern, (phrase) => phrase.replaceAll(" ", "\u00a0"))
    .replace(/(\w-)(?=\w)/g, "$1\u2060");
}
