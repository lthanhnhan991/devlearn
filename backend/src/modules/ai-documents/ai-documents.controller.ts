import fs from 'fs';
import type { Request, Response, NextFunction } from 'express';
import { AiDocumentsService, aiDocumentsService as defaultService } from './ai-documents.service';
import {
  createAiDocumentReqSchema,
  listAiDocumentsQuerySchema,
} from '../../types/dto/admin-ai-docs';
import type { Role } from '../../types/constants';
import { AppError, ERROR_CODES } from '../../types/errors';

export class AiDocumentsController {
  constructor(private readonly service: AiDocumentsService = defaultService) {}

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = listAiDocumentsQuerySchema.parse(req.query);
      const { data, meta } = await this.service.list(req.user!.id, req.user!.role as Role, query);
      res.status(200).json({ data, meta });
    } catch (error) {
      next(error);
    }
  };

  upload = async (req: Request, res: Response, next: NextFunction) => {
    const file = req.file;
    try {
      const parsed = createAiDocumentReqSchema.parse(req.body);
      if (!file) {
        throw new AppError(ERROR_CODES.VALIDATION_ERROR, 400, 'Vui lòng đính kèm tệp PDF.');
      }
      const data = await this.service.upload(req.user!.id, req.user!.role as Role, parsed, file);
      res.status(202).json({ data });
    } catch (error) {
      // Dọn tệp tạm nếu lỗi xảy ra trước khi service nhận file (service tự dọn khi đã nhận)
      if (file) fs.unlink(file.path, () => {});
      next(error);
    }
  };

  reingest = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const documentId = req.params.documentId as string;
      const data = await this.service.reingest(req.user!.id, req.user!.role as Role, documentId);
      res.status(202).json({ data });
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const documentId = req.params.documentId as string;
      await this.service.remove(req.user!.id, req.user!.role as Role, documentId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

export const aiDocumentsController = new AiDocumentsController();
