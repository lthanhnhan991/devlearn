import {
  IMPORT_MAX_QUESTIONS,
  OPTION_CONTENT_MAX,
  QUESTION_CONTENT_MAX,
  QUESTION_MAX_OPTIONS,
  QUESTION_MIN_OPTIONS,
} from '../../types/constants';
import type {
  ImportErrorCode,
  ImportValidationDetail,
  ImportWarningDetail,
  QuestionInput,
} from '../../types/dto/admin-exam';

const MAX_ERRORS = 100;
const ALLOWED_ROOT_KEYS = new Set(['questions']);
const ALLOWED_QUESTION_KEYS = new Set(['content', 'options']);
const ALLOWED_OPTION_KEYS = new Set(['content', 'isCorrect']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export interface ImportValidationResult {
  errors: ImportValidationDetail[];
  truncated: boolean;
  questions: QuestionInput[];
  warnings: ImportWarningDetail[];
}

export function validateImportPayload(
  rawBody: unknown,
  existingQuestionContents: string[],
  mode: 'append' | 'replace',
): ImportValidationResult {
  const errors: ImportValidationDetail[] = [];
  let truncated = false;

  const pushError = (path: string, code: ImportErrorCode, message: string) => {
    if (errors.length >= MAX_ERRORS) {
      truncated = true;
      return;
    }
    errors.push({ path, code, message });
  };

  if (!isPlainObject(rawBody)) {
    pushError('', 'WRONG_TYPE', 'Dữ liệu JSON phải là một đối tượng chứa trường "questions".');
    return { errors, truncated, questions: [], warnings: [] };
  }

  for (const key of Object.keys(rawBody)) {
    if (!ALLOWED_ROOT_KEYS.has(key)) {
      pushError(key, 'UNKNOWN_FIELD', `Trường "${key}" không được hỗ trợ ở cấp gốc.`);
    }
  }

  const rawQuestions = rawBody.questions;
  if (rawQuestions === undefined) {
    pushError('questions', 'REQUIRED', 'Thiếu trường "questions".');
    return { errors, truncated, questions: [], warnings: [] };
  }

  if (!Array.isArray(rawQuestions)) {
    pushError('questions', 'WRONG_TYPE', 'Trường "questions" phải là một mảng.');
    return { errors, truncated, questions: [], warnings: [] };
  }

  if (rawQuestions.length === 0) {
    pushError('questions', 'EMPTY_LIST', 'Danh sách câu hỏi không được để trống.');
    return { errors, truncated, questions: [], warnings: [] };
  }

  if (rawQuestions.length > IMPORT_MAX_QUESTIONS) {
    pushError(
      'questions',
      'TOO_MANY_QUESTIONS',
      `Tối đa ${IMPORT_MAX_QUESTIONS} câu hỏi mỗi lần nhập (hiện có ${rawQuestions.length}).`,
    );
    return { errors, truncated, questions: [], warnings: [] };
  }

  const validQuestions: QuestionInput[] = [];
  const seenQuestions = new Map<string, number>();
  const existingSet = new Set(existingQuestionContents.map((c) => c.trim().toLowerCase()));
  const warnings: ImportWarningDetail[] = [];

  for (let i = 0; i < rawQuestions.length; i++) {
    const qRaw = rawQuestions[i];
    const qPath = `questions[${i}]`;
    const qLabel = `Câu ${i + 1}`;

    if (!isPlainObject(qRaw)) {
      pushError(qPath, 'WRONG_TYPE', `${qLabel}: phải là một đối tượng.`);
      continue;
    }

    for (const key of Object.keys(qRaw)) {
      if (!ALLOWED_QUESTION_KEYS.has(key)) {
        pushError(`${qPath}.${key}`, 'UNKNOWN_FIELD', `${qLabel}: trường "${key}" không hợp lệ.`);
      }
    }

    let qContentValid = false;
    let qContentTrimmed = '';
    if (qRaw.content === undefined) {
      pushError(`${qPath}.content`, 'REQUIRED', `${qLabel}: thiếu nội dung câu hỏi.`);
    } else if (typeof qRaw.content !== 'string') {
      pushError(`${qPath}.content`, 'WRONG_TYPE', `${qLabel}: nội dung câu hỏi phải là chuỗi.`);
    } else {
      qContentTrimmed = qRaw.content.trim();
      if (qContentTrimmed.length === 0) {
        pushError(`${qPath}.content`, 'EMPTY_CONTENT', `${qLabel}: nội dung câu hỏi không được rỗng.`);
      } else if (qContentTrimmed.length > QUESTION_CONTENT_MAX) {
        pushError(
          `${qPath}.content`,
          'TOO_LONG',
          `${qLabel}: nội dung câu hỏi tối đa ${QUESTION_CONTENT_MAX} ký tự.`,
        );
      } else {
        qContentValid = true;
        const normalizedQ = qContentTrimmed.toLowerCase();
        const firstIdx = seenQuestions.get(normalizedQ);
        if (firstIdx !== undefined) {
          pushError(
            `${qPath}.content`,
            'DUPLICATE_QUESTION',
            `${qLabel}: nội dung trùng với Câu ${firstIdx + 1} trong tệp.`,
          );
        } else {
          seenQuestions.set(normalizedQ, i);
          if (mode === 'append' && existingSet.has(normalizedQ)) {
            warnings.push({
              path: `${qPath}.content`,
              code: 'DUPLICATE_OF_EXISTING',
              message: `${qLabel}: trùng nội dung với câu hỏi đã có trong bài kiểm tra.`,
            });
          }
        }
      }
    }

    const rawOptions = qRaw.options;
    const validOptions: { content: string; isCorrect: boolean }[] = [];
    let optionsValid = true;

    if (rawOptions === undefined) {
      pushError(`${qPath}.options`, 'REQUIRED', `${qLabel}: thiếu danh sách lựa chọn.`);
      optionsValid = false;
    } else if (!Array.isArray(rawOptions)) {
      pushError(`${qPath}.options`, 'WRONG_TYPE', `${qLabel}: "options" phải là một mảng.`);
      optionsValid = false;
    } else {
      if (rawOptions.length < QUESTION_MIN_OPTIONS) {
        pushError(
          `${qPath}.options`,
          'TOO_FEW_OPTIONS',
          `${qLabel}: cần ${QUESTION_MIN_OPTIONS}–${QUESTION_MAX_OPTIONS} lựa chọn (hiện có ${rawOptions.length}).`,
        );
        optionsValid = false;
      } else if (rawOptions.length > QUESTION_MAX_OPTIONS) {
        pushError(
          `${qPath}.options`,
          'TOO_MANY_OPTIONS',
          `${qLabel}: cần ${QUESTION_MIN_OPTIONS}–${QUESTION_MAX_OPTIONS} lựa chọn (hiện có ${rawOptions.length}).`,
        );
        optionsValid = false;
      }

      const seenOpts = new Map<string, number>();
      let correctCount = 0;

      for (let j = 0; j < rawOptions.length; j++) {
        const optRaw = rawOptions[j];
        const optPath = `${qPath}.options[${j}]`;
        const optLetter = String.fromCharCode(65 + j);

        if (!isPlainObject(optRaw)) {
          pushError(optPath, 'WRONG_TYPE', `${qLabel} (${optLetter}): lựa chọn phải là đối tượng.`);
          optionsValid = false;
          continue;
        }

        for (const key of Object.keys(optRaw)) {
          if (!ALLOWED_OPTION_KEYS.has(key)) {
            pushError(`${optPath}.${key}`, 'UNKNOWN_FIELD', `${qLabel} (${optLetter}): trường "${key}" không hợp lệ.`);
            optionsValid = false;
          }
        }

        let optContent = '';
        if (optRaw.content === undefined) {
          pushError(`${optPath}.content`, 'REQUIRED', `${qLabel} (${optLetter}): thiếu nội dung lựa chọn.`);
          optionsValid = false;
        } else if (typeof optRaw.content !== 'string') {
          pushError(`${optPath}.content`, 'WRONG_TYPE', `${qLabel} (${optLetter}): nội dung lựa chọn phải là chuỗi.`);
          optionsValid = false;
        } else {
          optContent = optRaw.content.trim();
          if (optContent.length === 0) {
            pushError(`${optPath}.content`, 'EMPTY_CONTENT', `${qLabel} (${optLetter}): nội dung lựa chọn không được rỗng.`);
            optionsValid = false;
          } else if (optContent.length > OPTION_CONTENT_MAX) {
            pushError(
              `${optPath}.content`,
              'TOO_LONG',
              `${qLabel} (${optLetter}): nội dung lựa chọn tối đa ${OPTION_CONTENT_MAX} ký tự.`,
            );
            optionsValid = false;
          } else {
            const normOpt = optContent.toLowerCase();
            const dupIdx = seenOpts.get(normOpt);
            if (dupIdx !== undefined) {
              pushError(
                `${optPath}.content`,
                'DUPLICATE_OPTION',
                `${qLabel} (${optLetter}): trùng nội dung với lựa chọn ${String.fromCharCode(65 + dupIdx)}.`,
              );
              optionsValid = false;
            } else {
              seenOpts.set(normOpt, j);
            }
          }
        }

        let optCorrect = false;
        if (optRaw.isCorrect === undefined) {
          pushError(`${optPath}.isCorrect`, 'REQUIRED', `${qLabel} (${optLetter}): thiếu trường "isCorrect".`);
          optionsValid = false;
        } else if (typeof optRaw.isCorrect !== 'boolean') {
          pushError(`${optPath}.isCorrect`, 'WRONG_TYPE', `${qLabel} (${optLetter}): "isCorrect" phải là boolean.`);
          optionsValid = false;
        } else {
          optCorrect = optRaw.isCorrect;
          if (optCorrect) correctCount++;
        }

        if (optionsValid) {
          validOptions.push({ content: optContent, isCorrect: optCorrect });
        }
      }

      if (rawOptions.length >= QUESTION_MIN_OPTIONS) {
        if (correctCount === 0) {
          pushError(`${qPath}.options`, 'NO_CORRECT_OPTION', `${qLabel}: chưa có đáp án đúng.`);
          optionsValid = false;
        } else if (correctCount > 1) {
          pushError(
            `${qPath}.options`,
            'MULTIPLE_CORRECT_OPTIONS',
            `${qLabel}: có ${correctCount} đáp án đúng (chỉ được phép 1).`,
          );
          optionsValid = false;
        }
      }
    }

    if (qContentValid && optionsValid) {
      validQuestions.push({ content: qContentTrimmed, options: validOptions });
    }
  }

  return { errors, truncated, questions: validQuestions, warnings };
}
