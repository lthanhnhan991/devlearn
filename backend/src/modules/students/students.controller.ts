import type { Request, Response, NextFunction } from 'express';
import {
  adminStudentsQuerySchema,
  adminStudentsExportQuerySchema,
} from '../../types/dto/admin-student';
import type { Role } from '../../types/constants';
import {
  StudentsService,
  studentsService as defaultService,
} from './students.service';

export class StudentsController {
  constructor(private readonly service: StudentsService = defaultService) {}

  getSummary = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getSummary();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  listStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = adminStudentsQuerySchema.parse(req.query);
      const result = await this.service.listStudents(query);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  exportStudentsCsv = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = adminStudentsExportQuerySchema.parse(req.query);
      const { filename, csvContent } = await this.service.exportStudentsCsv(query);

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      );
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).send(csvContent);
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const studentId = req.params.studentId as string;
      const data = await this.service.getStudentProfile(
        req.user!.id,
        req.user!.role as Role,
        studentId,
      );
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const studentsController = new StudentsController();
