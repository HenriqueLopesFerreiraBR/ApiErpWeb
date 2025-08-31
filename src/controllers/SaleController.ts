import { Request, Response } from 'express';
import { Sale } from '../models';

export class SaleController {
  async create(req: Request, res: Response) {
    try {
      const sale = await Sale.create(req.body);
      res.status(201).json(sale);
    } catch (error) {
      res.status(400).json({ error: 'Error creating sale', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const sales = await Sale.findAll();
      res.json(sales);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching sales', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const sale = await Sale.findByPk(req.params.id);
      if (!sale) return res.status(404).json({ error: 'Sale not found' });
      res.json(sale);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching sale', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const sale = await Sale.findByPk(req.params.id);
      if (!sale) return res.status(404).json({ error: 'Sale not found' });
      await sale.update(req.body);
      res.json(sale);
    } catch (error) {
      res.status(400).json({ error: 'Error updating sale', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const sale = await Sale.findByPk(req.params.id);
      if (!sale) return res.status(404).json({ error: 'Sale not found' });
      await sale.destroy();
      res.json({ message: 'Sale deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting sale', details: error });
    }
  }
}
