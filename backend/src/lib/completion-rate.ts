/**
 * Tỷ lệ hoàn thành khóa học (%): số ghi danh đã hoàn thành ÷ tổng ghi danh × 100,
 * làm tròn 1 chữ số thập phân; 0 khi chưa có ghi danh nào.
 * Định nghĩa dùng chung cho Dashboard (A01) và GET /public/stats (concept-admin-users-dashboard).
 */
export function computeCompletionRate(completed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 100 * 10) / 10;
}
