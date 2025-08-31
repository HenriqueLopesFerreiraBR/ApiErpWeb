import { Request, Response } from "express";
import { Category } from "../models/Category";

export class CategoryController {
  async create(req: Request, res: Response) {
    try {
      const { name, description } = req.body;
      if (!name || description) {
        return res.status(404).json({ error: "Preencha todos os campos" });
      }
      const category = await Category.create({ name, description });
      res.status(201).json(category);
    } catch (error) {
      res.status(433).json(error);
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const categories = await Category.findAll();
      res.status(200).json(categories);
    } catch (error) {
      res.status(500).json(error);
    }
  }
  async getId(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const category = await Category.findByPk(id, { include: Category });

      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }

      res.status(200).json(category);
    } catch (error) {
      res.status(500).json(error);
    }
  }

  async update(req: Request, res: Response) {
    try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: 'category not found' });

    await category.update(req.body);
    res.json(category);
    } catch (error) {
      res.status(500).json(error);
    }
  }

    async delete(req: Request, res: Response) {
      const { id } = req.params;
      const category = await Category.findByPk(id);
      if (!category) return res.status(404).json({ error: 'User not found' });
  
      await category.destroy();
      res.json({ message: 'User deleted' });
    }
}
