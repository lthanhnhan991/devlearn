import type { Request, Response, NextFunction } from 'express';
import { createStaffReqSchema, listStaffQuerySchema } from '../../types/dto/admin-user';
import { StaffService, staffService as defaultService } from './staff.service';

export class StaffController {
  constructor(private readonly service: StaffService = defaultService) {}

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = listStaffQuerySchema.parse(req.query);
      const { data, meta } = await this.service.list(query);
      res.status(200).json({ data, meta });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = createStaffReqSchema.parse(req.body);
      const data = await this.service.create(body);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const staffController = new StaffController();
