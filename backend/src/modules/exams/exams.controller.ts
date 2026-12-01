import type { Request, Response, NextFunction } from 'express';
import { ExamsService, examsService as defaultService } from './exams.service';

export class ExamsController {
  constructor(private readonly service: ExamsService = defaultService) {}

  getExam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const examId = req.params.examId as string;
      const data = await this.service.getExamInfo(userId, examId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getExamQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const examId = req.params.examId as string;
      const data = await this.service.getExamQuestions(userId, examId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const examsController = new ExamsController();
