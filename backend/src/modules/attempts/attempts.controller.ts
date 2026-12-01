import type { Request, Response, NextFunction } from 'express';
import { submitAttemptReqSchema } from '../../types/dto/exam';
import {
  AttemptsService,
  attemptsService as defaultService,
} from './attempts.service';

export class AttemptsController {
  constructor(private readonly service: AttemptsService = defaultService) {}

  submitAttempt = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const examId = req.params.examId as string;
      const parsed = submitAttemptReqSchema.parse(req.body);
      const data = await this.service.submitAttempt(userId, examId, parsed);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getMyExamResults = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const data = await this.service.getMyExamResults(userId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getMyAttemptReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const attemptId = req.params.attemptId as string;
      const data = await this.service.getMyAttemptReview(userId, attemptId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const attemptsController = new AttemptsController();
