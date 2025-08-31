import { Request, Response } from 'express';
import { Stock } from '../models';

export class StockController {
  async create(req: Request, res: Response) {
    try {
      const stock = await Stock.create(req.body);
      res.status(201).json(stock);
    } catch (error) {
      res.status(400).json({ error: 'Error creating stock', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const stocks = await Stock.findAll();
      res.json(stocks);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching stocks', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const stock = await Stock.findByPk(req.params.id);
      if (!stock) return res.status(404).json({ error: 'Stock not found' });
      res.json(stock);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching stock', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const stock = await Stock.findByPk(req.params.id);
      if (!stock) return res.status(404).json({ error: 'Stock not found' });
      await stock.update(req.body);
      res.json(stock);
    } catch (error) {
      res.status(400).json({ error: 'Error updating stock', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const stock = await Stock.findByPk(req.params.id);
      if (!stock) return res.status(404).json({ error: 'Stock not found' });
      await stock.destroy();
      res.json({ message: 'Stock deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting stock', details: error });
    }
  }
}
