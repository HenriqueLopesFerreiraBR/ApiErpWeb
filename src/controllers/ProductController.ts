import { Request, Response } from 'express';
import { Product } from '../models';

export class ProductController {
  async create(req: Request, res: Response) {
    try {
      const product = await Product.create(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: 'Error creating product', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    const products = await Product.findAll();
    res.json(products);
  }

  async getById(req: Request, res: Response) {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  }

  async update(req: Request, res: Response) {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await product.update(req.body);
    res.json(product);
  }

  async delete(req: Request, res: Response) {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await product.destroy();
    res.json({ message: 'Product deleted' });
  }
}
