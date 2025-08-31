import { Request, Response, NextFunction } from 'express';

export class RoleMiddleware {
  static isAdmin(req: Request, res: Response, next: NextFunction) {
    const { role } = (req as any).user;
    if (role !== 'Administrador') {
      return res.status(403).json({ error: 'Access denied. Admins only.' });
    }
    next();
  }

  static hasRole(allowedRoles: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
      const { role } = (req as any).user;
      if (!allowedRoles.includes(role)) {
        return res.status(403).json({ error: 'Access denied.' });
      }
      next();
    };
  }
}
