'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { askAi, getAiMessages } from '@/services';
import { AI_QUESTION_MAX_LENGTH, ERROR_CODES } from '@/types';
import type { AiMessageDto } from '@/types';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { getChatErrorCode, getChatErrorMessage } from '@/features/ai/ai-errors';
import { MessageBubble, PendingMessageBubble } from './MessageBubble';

const HISTORY_LIMIT = 50;

/** Lỗi tạm thời / có thể thử lại: hiển thị dạng cảnh báo thay vì lỗi. */
const WARNING_CODES: readonly string[] = [
  ERROR_CODES.RATE_LIMITED,
  ERROR_CODES.AI_UNAVAILABLE,
  ERROR_CODES.AI_TIMEOUT,
  ERROR_CODES.NO_READY_DOCUMENTS,
];

export interface ChatPanelProps {
  courseId: string;
  courseTitle: string;
  hasReadyDocuments: boolean;
}

interface AskError {
  code: string;
  message: string;
}

/**
 * Khung hỏi đáp của một khóa học (C07). Cha nên đặt `key={courseId}` để đổi khóa là reset toàn bộ state.
 * Khi hỏi lỗi, câu hỏi được trả lại ô nhập để gửi lại (máy chủ không lưu lượt lỗi 502/504).
 */
export function ChatPanel({ courseId, courseTitle, hasReadyDocuments }: ChatPanelProps) {
  const [messages, setMessages] = useState<AiMessageDto[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const [question, setQuestion] = useState('');
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [askError, setAskError] = useState<AskError | null>(null);
  // Máy chủ báo chưa có tài liệu READY dù danh sách khóa nói ngược lại (dữ liệu cũ)
  const [noDocsFromServer, setNoDocsFromServer] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setHistoryLoading(true);
    setHistoryError(null);
    getAiMessages(courseId, HISTORY_LIMIT)
      .then((data) => {
        if (!cancelled) setMessages(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setHistoryError(getChatErrorMessage(err, 'Không thể tải lịch sử hỏi đáp.'));
        }
      })
      .finally(() => {
        if (!cancelled) setHistoryLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [courseId]);

  // Cuộn xuống cuối khi có tin nhắn mới hoặc đang chờ trả lời
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, pendingQuestion, historyLoading]);

  const canAsk = hasReadyDocuments && !noDocsFromServer;
  const trimmed = question.trim();
  const tooLong = question.length > AI_QUESTION_MAX_LENGTH;
  const sending = pendingQuestion !== null;
  const sendDisabled = !canAsk || sending || trimmed.length === 0 || tooLong;

  async function handleSend() {
    if (sendDisabled) return;
    const text = trimmed;
    setAskError(null);
    setPendingQuestion(text);
    setQuestion('');
    try {
      const reply = await askAi(courseId, text);
      setMessages((prev) => [...prev, reply]);
    } catch (err: unknown) {
      const code = getChatErrorCode(err);
      if (code === ERROR_CODES.NO_READY_DOCUMENTS) setNoDocsFromServer(true);
      setAskError({ code, message: getChatErrorMessage(err) });
      setQuestion(text);
    } finally {
      setPendingQuestion(null);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void handleSend();
    }
  }

  const showEmpty = !historyLoading && historyError === null && messages.length === 0 && !sending;

  return (
    <section
      aria-label={`Hỏi đáp khóa học ${courseTitle}`}
      className="flex min-h-[28rem] flex-col rounded-xl border border-slate-200 bg-slate-50"
    >
      <header className="border-b border-slate-200 bg-white px-5 py-3">
        <h2 className="truncate text-sm font-semibold text-slate-900">{courseTitle}</h2>
        <p className="text-xs text-slate-500">Trợ lý AI chỉ trả lời dựa trên tài liệu của khóa học này.</p>
      </header>

      <div ref={listRef} className="h-[55vh] min-h-64 flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {historyLoading ? (
          <p className="py-8 text-center text-sm text-slate-400">Đang tải lịch sử hỏi đáp…</p>
        ) : null}

        {historyError ? <Alert tone="danger">{historyError}</Alert> : null}

        {showEmpty ? (
          <p className="py-8 text-center text-sm text-slate-500">
            {canAsk
              ? 'Chưa có câu hỏi nào. Hãy hỏi về nội dung tài liệu của khóa học.'
              : 'Chưa thể đặt câu hỏi cho khóa học này.'}
          </p>
        ) : null}

        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}

        {pendingQuestion !== null ? <PendingMessageBubble question={pendingQuestion} /> : null}
      </div>

      <div className="space-y-3 border-t border-slate-200 bg-white px-5 py-4">
        {!canAsk ? (
          <Alert tone="warning">
            Khóa học này chưa có tài liệu nào được nạp cho Trợ lý AI. Vui lòng quay lại sau khi giảng viên bổ sung.
          </Alert>
        ) : null}

        {askError && !(noDocsFromServer && askError.code === ERROR_CODES.NO_READY_DOCUMENTS) ? (
          <Alert tone={WARNING_CODES.includes(askError.code) ? 'warning' : 'danger'}>{askError.message}</Alert>
        ) : null}

        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label htmlFor={`ai-question-${courseId}`} className="sr-only">
              Câu hỏi cho Trợ lý AI
            </label>
            <textarea
              id={`ai-question-${courseId}`}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!canAsk || sending}
              rows={2}
              placeholder={canAsk ? 'Nhập câu hỏi (Enter để gửi, Shift+Enter xuống dòng)' : 'Chưa có tài liệu để hỏi'}
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-client-primary focus-visible:outline-none disabled:bg-slate-50"
            />
            <p className={tooLong ? 'mt-1 text-xs text-rose-700' : 'mt-1 text-xs text-slate-400'}>
              {question.length}/{AI_QUESTION_MAX_LENGTH}
              {tooLong ? ' — câu hỏi quá dài' : ''}
            </p>
          </div>

          <Button
            variant="client-primary"
            loading={sending}
            disabled={sendDisabled}
            onClick={() => void handleSend()}
          >
            Gửi
          </Button>
        </div>
      </div>
    </section>
  );
}
