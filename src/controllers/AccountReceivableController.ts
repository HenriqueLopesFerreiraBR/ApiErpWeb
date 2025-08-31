import { Request, Response } from 'express';
import { AccountReceivable } from '../models';

export class AccountReceivableController {
  async create(req: Request, res: Response) {
    try {
      const receivable = await AccountReceivable.create(req.body);
      res.status(201).json(receivable);
    } catch (error) {
      res.status(400).json({ error: 'Error creating receivable', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const receivables = await AccountReceivable.findAll();
      res.json(receivables);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching receivables', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const receivable = await AccountReceivable.findByPk(req.params.id);
      if (!receivable) return res.status(404).json({ error: 'Receivable not found' });
      res.json(receivable);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching receivable', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const receivable = await AccountReceivable.findByPk(req.params.id);
      if (!receivable) return res.status(404).json({ error: 'Receivable not found' });
      await receivable.update(req.body);
      res.json(receivable);
    } catch (error) {
      res.status(400).json({ error: 'Error updating receivable', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const receivable = await AccountReceivable.findByPk(req.params.id);
      if (!receivable) return res.status(404).json({ error: 'Receivable not found' });
      await receivable.destroy();
      res.json({ message: 'Receivable deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting receivable', details: error });
    }
  }
}
