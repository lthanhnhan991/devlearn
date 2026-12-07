import type { ReactNode } from 'react';
import type { AiMessageDto } from '@/types';
import { cn } from '@/lib/cn';
import { SourceLine } from './SourceLine';

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function QuestionBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-client-primary px-4 py-2.5 text-sm text-white">
        {children}
      </div>
    </div>
  );
}

/** Một lượt hỏi đáp: câu hỏi (phải) + câu trả lời (trái) kèm nguồn trích dẫn. Nội dung hiển thị dạng văn bản thuần. */
export function MessageBubble({ message }: { message: AiMessageDto }) {
  const { found, sources } = message;

  return (
    <div className="space-y-3">
      <QuestionBubble>{message.question}</QuestionBubble>

      <div className="flex justify-start">
        <div
          className={cn(
            'max-w-[85%] rounded-2xl rounded-bl-md border px-4 py-3 text-sm',
            found ? 'border-slate-200 bg-white text-slate-800' : 'border-amber-200 bg-amber-50 text-amber-900',
          )}
        >
          {!found ? (
            <p className="mb-1 text-xs font-semibold">Không tìm thấy trong tài liệu của khóa học</p>
          ) : null}

          <p className="whitespace-pre-wrap break-words">{message.answer}</p>

          {found && sources.length > 0 ? (
            <div className="mt-3 border-t border-slate-100 pt-2">
              <p className="text-xs font-semibold text-slate-500">Nguồn trích dẫn</p>
              <ul className="mt-1 space-y-0.5">
                {sources.map((source, i) => (
                  <SourceLine key={`${source.documentId}-${source.page}-${i}`} source={source} index={i + 1} />
                ))}
              </ul>
            </div>
          ) : null}

          <time dateTime={message.createdAt} className="mt-2 block text-[11px] text-slate-400">
            {formatTime(message.createdAt)}
          </time>
        </div>
      </div>
    </div>
  );
}

/** Lượt hỏi đang chờ trả lời (chưa được lưu ở máy chủ). */
export function PendingMessageBubble({ question }: { question: string }) {
  return (
    <div className="space-y-3" aria-live="polite">
      <QuestionBubble>{question}</QuestionBubble>
      <div className="flex justify-start">
        <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
          <span className="animate-pulse">Trợ lý AI đang tìm trong tài liệu…</span>
        </div>
      </div>
    </div>
  );
}
