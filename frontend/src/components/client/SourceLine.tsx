import type { SourceDto } from '@/types';

export interface SourceLineProps {
  source: SourceDto;
  /** Số thứ tự hiển thị (bắt đầu từ 1). */
  index: number;
}

/** Một nguồn trích dẫn: tên tệp + số trang; bấm để xem đoạn trích. Không hiển thị điểm liên quan. */
export function SourceLine({ source, index }: SourceLineProps) {
  return (
    <li className="text-xs text-slate-600">
      <details className="group">
        <summary className="cursor-pointer select-none list-none rounded-md px-1.5 py-1 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-client-primary">
          <span className="font-semibold text-client-primary">[{index}]</span>{' '}
          <span className="font-medium text-slate-800">{source.fileName}</span>
          <span className="text-slate-500"> · trang {source.page}</span>
        </summary>
        <p className="mt-1 whitespace-pre-wrap break-words rounded-md bg-slate-50 px-2.5 py-2 text-slate-600">
          {source.snippet}
        </p>
      </details>
    </li>
  );
}
