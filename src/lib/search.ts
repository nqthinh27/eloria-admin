/**
 * Thời gian chờ sau lần gõ cuối cùng rồi mới gọi API tìm kiếm (user chốt 2026-12-16):
 * mỗi ký tự đổi mà gọi lại thì tốn tài nguyên server. Dùng chung cho mọi ô search gọi API.
 * Nhấn Enter ở ô search của bảng để tìm ngay, không cần chờ.
 */
export const SEARCH_DEBOUNCE_MS = 2000
