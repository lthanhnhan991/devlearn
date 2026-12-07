import type { Request, Response, NextFunction } from 'express';
import { AiChatService, aiChatService as defaultService } from './ai-chat.service';
import { aiMessagesQuerySchema, askReqSchema } from '../../types/dto/ai';

export class AiChatController {
  constructor(private readonly service: AiChatService = defaultService) {}

  listCourses = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.listCourses(req.user!.id);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  listMessages = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const { limit } = aiMessagesQuerySchema.parse(req.query);
      const data = await this.service.listMessages(req.user!.id, courseId, limit);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  ask = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const { question } = askReqSchema.parse(req.body);
      const data = await this.service.ask(req.user!.id, courseId, question);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const aiChatController = new AiChatController();
