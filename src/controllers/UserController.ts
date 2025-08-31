import { Request, Response } from 'express';
import { User, Role } from '../models';
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/generateToken';

export class UserController {
  async register(req: Request, res: Response) {
    try {
      const { name, email, password, roleId } = req.body;
      const user = await User.create({ name, email, password, roleId });
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err });
    }
  }

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }, include: Role });

    if (!user) return res.status(404).json({ error: 'User not found' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user.id, user.name || '');
    res.json({ token });
  }

  async getAll(req: Request, res: Response) {
    const users = await User.findAll({ include: Role });
    res.json(users);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const user = await User.findByPk(id, { include: Role });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    await user.update(req.body);
    res.json(user);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    await user.destroy();
    res.json({ message: 'User deleted' });
  }
}
