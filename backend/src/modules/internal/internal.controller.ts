import type { Request, Response, NextFunction } from 'express';
import { InternalService, internalService as defaultService } from './internal.service';
import { ragStatusCallbackReqSchema } from './internal.schema';

export class InternalController {
  constructor(private readonly service: InternalService = defaultService) {}

  postAiDocumentStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const documentId = req.params.documentId as string;
      const parsed = ragStatusCallbackReqSchema.parse(req.body);
      const data = await this.service.applyRagStatusCallback(documentId, parsed);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  };
}

export const internalController = new InternalController();
