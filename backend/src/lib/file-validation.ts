import fs from 'fs';
import { env } from '../config/env';
import { AppError, ERROR_CODES } from '../types/errors';

const PDF_MAGIC = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d]); // %PDF-
const WEBM_MAGIC = Buffer.from([0x1a, 0x45, 0xdf, 0xa3]); // EBML header
const MP4_FTYP = Buffer.from('ftyp', 'ascii'); // ISO Base Media (bytes 4..7)

function readHeaderBytes(filePath: string, length: number): { buffer: Buffer; bytesRead: number } {
  const fd = fs.openSync(filePath, 'r');
  try {
    const buffer = Buffer.alloc(length);
    const bytesRead = fs.readSync(fd, buffer, 0, length, 0);
    return { buffer, bytesRead };
  } finally {
    fs.closeSync(fd);
  }
}

function isPdfMagic(buffer: Buffer, bytesRead: number): boolean {
  return bytesRead >= 5 && buffer.subarray(0, 5).equals(PDF_MAGIC);
}

function isVideoMagic(buffer: Buffer, bytesRead: number): boolean {
  const isMp4 = bytesRead >= 8 && buffer.subarray(4, 8).equals(MP4_FTYP);
  const isWebm = bytesRead >= 4 && buffer.subarray(0, 4).equals(WEBM_MAGIC);
  return isMp4 || isWebm;
}

/**
 * Kiểm tra dung lượng theo loại tệp và magic bytes thực tế trên đĩa
 * (chống giả mạo đuôi/MIME header; P10-9).
 */
export function validateUploadedFile(file: Express.Multer.File, expectedType: 'PDF' | 'VIDEO'): void {
  const maxMb = expectedType === 'PDF' ? env.MAX_PDF_MB : env.MAX_VIDEO_MB;
  if (file.size > maxMb * 1024 * 1024) {
    throw new AppError(
      ERROR_CODES.FILE_TOO_LARGE,
      413,
      expectedType === 'PDF'
        ? `Tệp PDF tối đa ${env.MAX_PDF_MB} MB.`
        : `Tệp video tối đa ${env.MAX_VIDEO_MB} MB.`,
    );
  }

  if (expectedType === 'PDF' && file.mimetype !== 'application/pdf') {
    throw new AppError(ERROR_CODES.UNSUPPORTED_FILE_TYPE, 415, 'Chỉ chấp nhận tệp PDF.');
  }

  if (expectedType === 'VIDEO' && file.mimetype !== 'video/mp4' && file.mimetype !== 'video/webm') {
    throw new AppError(ERROR_CODES.UNSUPPORTED_FILE_TYPE, 415, 'Chỉ chấp nhận video MP4 hoặc WebM.');
  }

  const { buffer, bytesRead } = readHeaderBytes(file.path, 12);
  if (expectedType === 'PDF' && !isPdfMagic(buffer, bytesRead)) {
    throw new AppError(
      ERROR_CODES.UNSUPPORTED_FILE_TYPE,
      415,
      'Nội dung tệp không phải PDF hợp lệ (sai magic bytes).',
    );
  }
  if (expectedType === 'VIDEO' && !isVideoMagic(buffer, bytesRead)) {
    throw new AppError(
      ERROR_CODES.UNSUPPORTED_FILE_TYPE,
      415,
      'Nội dung tệp không phải video MP4/WebM hợp lệ (sai magic bytes).',
    );
  }
}
