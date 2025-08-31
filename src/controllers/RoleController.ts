import { Request, Response } from 'express';
import { Role } from '../models';

export class RoleController {
  async create(req: Request, res: Response) {
    const { name } = req.body;
    const role = await Role.create({ name });
    res.status(201).json(role);
  }

  async getAll(req: Request, res: Response) {
    const roles = await Role.findAll();
    res.json(roles);
  }
}
