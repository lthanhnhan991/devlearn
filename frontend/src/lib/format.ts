const TIME_ZONE = 'Asia/Ho_Chi_Minh';

const DATE_TIME_FORMATTER = new Intl.DateTimeFormat('vi-VN', {
  timeZone: TIME_ZONE,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** Định dạng `dd/MM/yyyy HH:mm` theo múi giờ Asia/Ho_Chi_Minh (coding-standards-frontend). */
export function formatDateTime(iso: string | null | undefined, fallback = '—'): string {
  if (!iso) return fallback;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return fallback;

  const parts: Record<string, string> = {};
  for (const part of DATE_TIME_FORMATTER.formatToParts(date)) {
    parts[part.type] = part.value;
  }
  return `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}`;
}

/** Số nguyên có dấu phân cách nghìn theo kiểu Việt Nam (1.240). */
export function formatNumber(value: number): string {
  return value.toLocaleString('vi-VN');
}

/** Phần trăm tối đa 1 chữ số thập phân (61,5%). */
export function formatPercent(value: number): string {
  return `${value.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`;
}
