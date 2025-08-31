import { Request, Response } from 'express';
import { PaymentMethod } from '../models';

export class PaymentMethodController {
  async create(req: Request, res: Response) {
    try {
      const method = await PaymentMethod.create(req.body);
      res.status(201).json(method);
    } catch (error) {
      res.status(400).json({ error: 'Error creating payment method', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const methods = await PaymentMethod.findAll();
      res.json(methods);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching payment methods', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const method = await PaymentMethod.findByPk(req.params.id);
      if (!method) return res.status(404).json({ error: 'Payment method not found' });
      res.json(method);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching payment method', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const method = await PaymentMethod.findByPk(req.params.id);
      if (!method) return res.status(404).json({ error: 'Payment method not found' });
      await method.update(req.body);
      res.json(method);
    } catch (error) {
      res.status(400).json({ error: 'Error updating payment method', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const method = await PaymentMethod.findByPk(req.params.id);
      if (!method) return res.status(404).json({ error: 'Payment method not found' });
      await method.destroy();
      res.json({ message: 'Payment method deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting payment method', details: error });
    }
  }
}
