const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

/** Kiểm tra định dạng UUID trước khi truyền vào Prisma (id sai định dạng làm Prisma ném lỗi → 500). */
export function isUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}
