import { Request, Response } from 'express';
import { Supplier } from '../models';

export class SupplierController {
  async create(req: Request, res: Response) {
    try {
      const supplier = await Supplier.create(req.body);
      res.status(201).json(supplier);
    } catch (error) {
      res.status(400).json({ error: 'Error creating supplier', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    const suppliers = await Supplier.findAll();
    res.json(suppliers);
  }

  async getById(req: Request, res: Response) {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
    res.json(supplier);
  }

  async update(req: Request, res: Response) {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
    await supplier.update(req.body);
    res.json(supplier);
  }

  async delete(req: Request, res: Response) {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
    await supplier.destroy();
    res.json({ message: 'Supplier deleted' });
  }
}
