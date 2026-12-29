export type SiteTheme = "standard" | "tet";

/**
 * Giao diện đang kích hoạt cho website Nhật Phát:
 * - "standard" : Giao diện Chuẩn 1 (đã lưu snapshot tại git tag/branch `chuan-1`)
 * - "tet"      : Giao diện Tết Nguyên Đán Đinh Mùi 2027 (tinh tế, nhẹ nhàng, không nặng web)
 *
 * Chỉ cần đổi giá trị dưới đây sang "standard" rồi deploy lại để quay về Chuẩn 1 ngay lập tức.
 */
export const ACTIVE_THEME: SiteTheme = "tet";
export const IS_TET_THEME = ACTIVE_THEME === "tet";
