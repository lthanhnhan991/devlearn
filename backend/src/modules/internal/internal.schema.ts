import { z } from 'zod';

/** Body callback RAG → Backend (api-internal-rag). Không thuộc DTO chia sẻ với FE. */
export const ragStatusCallbackReqSchema = z.object({
  status: z.enum(['READY', 'FAILED']),
  chunkCount: z.number().int().min(0).optional(),
  errorMessage: z.string().max(100).optional(),
});

export type RagStatusCallbackReq = z.infer<typeof ragStatusCallbackReqSchema>;
