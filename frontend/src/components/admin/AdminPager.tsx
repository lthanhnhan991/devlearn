export interface AdminPagerProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  /** Danh từ đếm, vd. "nhân sự" → "Hiển thị 1–20 / 45 nhân sự". */
  noun: string;
  onPageChange: (page: number) => void;
}

/** Thanh phân trang kiểu quản trị (Trước / Sau) kèm dòng "Hiển thị a–b / n". */
export function AdminPager({ page, pageSize, total, totalPages, noun, onPageChange }: AdminPagerProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3 text-xs text-slate-500">
      <span>
        Hiển thị {start}–{end} / {total} {noun}
      </span>
      {totalPages > 1 ? (
        <nav aria-label="Phân trang" className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-admin-navy hover:bg-admin-bg disabled:cursor-not-allowed disabled:opacity-50"
          >
            Trước
          </button>
          <span>
            Trang {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-admin-navy hover:bg-admin-bg disabled:cursor-not-allowed disabled:opacity-50"
          >
            Sau
          </button>
        </nav>
      ) : null}
    </div>
  );
}
