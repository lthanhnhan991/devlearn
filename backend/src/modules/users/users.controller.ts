import type { Request, Response, NextFunction } from 'express';
import { updateUserReqSchema } from '../../types/dto/admin-user';
import type { Role } from '../../types/constants';
import { UsersService, usersService as defaultService, type UserActor } from './users.service';

function actorOf(req: Request): UserActor {
  return { id: req.user!.id, role: req.user!.role as Role };
}

export class UsersController {
  constructor(private readonly service: UsersService = defaultService) {}

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.params.userId as string;
      const body = updateUserReqSchema.parse(req.body);
      const data = await this.service.updateUser(actorOf(req), userId, body);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.params.userId as string;
      const data = await this.service.resetPassword(actorOf(req), userId);
      // Mật khẩu tạm là bí mật: không cho trình duyệt/proxy lưu cache phản hồi này
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

export const usersController = new UsersController();
