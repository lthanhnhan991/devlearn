import type { Request, Response, NextFunction } from 'express';
import type { Role } from '../../types/constants';
import { DashboardService, dashboardService as defaultService } from './dashboard.service';

export class DashboardController {
  constructor(private readonly service: DashboardService = defaultService) {}

  get = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getDashboard({
        id: req.user!.id,
        role: req.user!.role as Role,
      });
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const dashboardController = new DashboardController();
