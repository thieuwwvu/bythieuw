/** Tên khóa lưu lựa chọn của người dùng trên trình duyệt. */
export const storageKeys = { theme: "theme", locale: "locale" } as const;

/** localStorage có thể bị chặn. Khi đó website vẫn chạy, chỉ không nhớ lựa chọn. */
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {}
}
