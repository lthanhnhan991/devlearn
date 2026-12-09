import type { Request, Response, NextFunction } from 'express';
import {
  courseStudentsQuerySchema,
  courseStudentsExportQuerySchema,
} from '../../types/dto/admin-course-detail';
import type { Role } from '../../types/constants';
import {
  CourseStudentsService,
  courseStudentsService as defaultService,
} from './course-students.service';
import { studentsService } from '../students/students.service';

export class CourseStudentsController {
  constructor(private readonly service: CourseStudentsService = defaultService) {}

  getOverview = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const data = await this.service.getOverview(
        req.user!.id,
        req.user!.role as Role,
        courseId,
      );
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  listStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const query = courseStudentsQuerySchema.parse(req.query);
      const result = await this.service.listStudents(
        req.user!.id,
        req.user!.role as Role,
        courseId,
        query,
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  exportStudentsCsv = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const query = courseStudentsExportQuerySchema.parse(req.query);
      const { filename, csvContent } = await this.service.exportStudentsCsv(
        req.user!.id,
        req.user!.role as Role,
        courseId,
        query,
      );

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

  getStudentCourseProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courseId = req.params.courseId as string;
      const studentId = req.params.studentId as string;
      const data = await studentsService.getStudentProfile(
        req.user!.id,
        req.user!.role as Role,
        studentId,
        courseId,
      );
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const courseStudentsController = new CourseStudentsController();
