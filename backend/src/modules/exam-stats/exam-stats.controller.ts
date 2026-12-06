import type { Request, Response, NextFunction } from 'express';
import { examStatsQuerySchema } from '../../types/dto/admin-stats';
import {
  ExamStatsService,
  examStatsService as defaultService,
} from './exam-stats.service';

export class ExamStatsController {
  constructor(private readonly service: ExamStatsService = defaultService) {}

  getExamStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const query = examStatsQuerySchema.parse(req.query);
      const result = await this.service.getExamStats(req.user!.id, examId, query);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  getStudentAttempts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const studentId = req.params.studentId as string;
      const data = await this.service.getStudentAttempts(req.user!.id, examId, studentId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getAttemptReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const attemptId = req.params.attemptId as string;
      const data = await this.service.getAttemptReview(req.user!.id, attemptId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const examStatsController = new ExamStatsController();
