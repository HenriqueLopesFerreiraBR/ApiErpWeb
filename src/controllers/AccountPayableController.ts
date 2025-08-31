import { Request, Response } from 'express';
import { AccountPayable } from '../models';

export class AccountPayableController {
  async create(req: Request, res: Response) {
    try {
      const payable = await AccountPayable.create(req.body);
      res.status(201).json(payable);
    } catch (error) {
      res.status(400).json({ error: 'Error creating payable', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const payables = await AccountPayable.findAll();
      res.json(payables);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching payables', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const payable = await AccountPayable.findByPk(req.params.id);
      if (!payable) return res.status(404).json({ error: 'Payable not found' });
      res.json(payable);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching payable', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const payable = await AccountPayable.findByPk(req.params.id);
      if (!payable) return res.status(404).json({ error: 'Payable not found' });
      await payable.update(req.body);
      res.json(payable);
    } catch (error) {
      res.status(400).json({ error: 'Error updating payable', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const payable = await AccountPayable.findByPk(req.params.id);
      if (!payable) return res.status(404).json({ error: 'Payable not found' });
      await payable.destroy();
      res.json({ message: 'Payable deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting payable', details: error });
    }
  }
}
