const FORMULA_PREFIXES = ['=', '+', '-', '@', '\t', '\r'];

/**
 * Chuẩn hóa 1 ô CSV:
 * - Chống formula injection (=, +, -, @, tab, CR) bằng cách thêm dấu nháy đơn ' ở đầu.
 * - Escape dấu ngoặc kép " thành "" và bọc ngoặc kép nếu có dấu phẩy, xuống dòng hoặc ngoặc kép.
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  let str = String(value);

  if (str.length > 0 && FORMULA_PREFIXES.some((prefix) => str.startsWith(prefix))) {
    str = `'${str}`;
  }

  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }

  return str;
}

export function formatCsvRow(cells: readonly (string | number | null | undefined)[]): string {
  return cells.map((cell) => escapeCsvCell(cell)).join(',');
}

export function buildCsvDocument(
  headers: readonly string[],
  rows: readonly (readonly (string | number | null | undefined)[])[],
): string {
  const lines = [formatCsvRow(headers), ...rows.map((row) => formatCsvRow(row))];
  // UTF-8 BOM (\uFEFF) để Excel nhận diện đúng tiếng Việt + CRLF
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}
