import type { Request, Response, NextFunction } from 'express';
import {
  createAdminExamReqSchema,
  updateAdminExamReqSchema,
  updateAdminExamStatusReqSchema,
  questionInputSchema,
  reorderQuestionsReqSchema,
  importQuestionsQuerySchema,
} from '../../types/dto/admin-exam';
import type { Role } from '../../types/constants';
import {
  AdminExamsService,
  adminExamsService as defaultService,
} from './admin-exams.service';

export class AdminExamsController {
  constructor(private readonly service: AdminExamsService = defaultService) {}

  listExams = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const data = await this.service.listExams(req.user!.id, req.user!.role as Role, courseId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  createExam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const parsed = createAdminExamReqSchema.parse(req.body);
      const data = await this.service.createExam(req.user!.id, req.user!.role as Role, courseId, parsed);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getExam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const data = await this.service.getExam(req.user!.id, req.user!.role as Role, examId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  updateExam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const parsed = updateAdminExamReqSchema.parse(req.body);
      const data = await this.service.updateExam(req.user!.id, req.user!.role as Role, examId, parsed);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  updateExamStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const parsed = updateAdminExamStatusReqSchema.parse(req.body);
      const data = await this.service.updateExamStatus(req.user!.id, req.user!.role as Role, examId, parsed.status);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  deleteExam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      await this.service.deleteExam(req.user!.id, req.user!.role as Role, examId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  createQuestion = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const parsed = questionInputSchema.parse(req.body);
      const data = await this.service.createQuestion(req.user!.id, req.user!.role as Role, examId, parsed);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  };

  updateQuestion = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const questionId = req.params.questionId as string;
      const parsed = questionInputSchema.parse(req.body);
      const data = await this.service.updateQuestion(req.user!.id, req.user!.role as Role, questionId, parsed);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  deleteQuestion = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const questionId = req.params.questionId as string;
      const data = await this.service.deleteQuestion(req.user!.id, req.user!.role as Role, questionId);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  importQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const query = importQuestionsQuerySchema.parse(req.query);
      const data = await this.service.importQuestions(
        req.user!.id,
        req.user!.role as Role,
        examId,
        query.mode,
        query.dryRun,
        req.body,
      );
      res.status(query.dryRun ? 200 : 201).json({ data });
    } catch (error) {
      next(error);
    }
  };

  reorderQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const examId = req.params.examId as string;
      const parsed = reorderQuestionsReqSchema.parse(req.body);
      const orderedIds = await this.service.reorderQuestions(
        req.user!.id,
        req.user!.role as Role,
        examId,
        parsed.orderedIds,
      );
      res.status(200).json({ data: { orderedIds } });
    } catch (error) {
      next(error);
    }
  };
}

export const adminExamsController = new AdminExamsController();
