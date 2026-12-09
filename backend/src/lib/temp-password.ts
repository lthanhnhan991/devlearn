import { randomInt } from 'crypto';

// Bỏ các ký tự dễ nhầm: I, l, O (chữ) và 0, 1 (số)
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz';
const DIGITS = '23456789';
const TEMP_PASSWORD_LENGTH = 12;

function pick(chars: string): string {
  return chars.charAt(randomInt(chars.length));
}

/**
 * Sinh mật khẩu tạm 12 ký tự bằng `crypto.randomInt` (api-admin-users-dashboard):
 * chữ + số, có ít nhất một chữ và một số, không chứa ký tự dễ nhầm.
 * Thỏa luật mật khẩu chung (≥ 8 ký tự, có chữ và số). KHÔNG ghi log giá trị trả về.
 */
export function generateTemporaryPassword(): string {
  const all = LETTERS + DIGITS;
  const chars: string[] = [pick(LETTERS), pick(DIGITS)];
  while (chars.length < TEMP_PASSWORD_LENGTH) {
    chars.push(pick(all));
  }

  // Fisher–Yates để vị trí chữ/số bắt buộc không cố định ở đầu chuỗi
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const a = chars[i];
    const b = chars[j];
    if (a === undefined || b === undefined) continue;
    chars[i] = b;
    chars[j] = a;
  }

  return chars.join('');
}
