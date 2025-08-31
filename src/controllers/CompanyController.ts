import { Request, Response } from 'express';
import { Company } from '../models';

export class CompanyController {
  async create(req: Request, res: Response) {
    try {
      const company = await Company.create(req.body);
      res.status(201).json(company);
    } catch (error) {
      res.status(400).json({ error: 'Error creating company', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const companies = await Company.findAll();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching companies', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const company = await Company.findByPk(req.params.id);
      if (!company) return res.status(404).json({ error: 'Company not found' });
      res.json(company);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching company', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const company = await Company.findByPk(req.params.id);
      if (!company) return res.status(404).json({ error: 'Company not found' });
      await company.update(req.body);
      res.json(company);
    } catch (error) {
      res.status(400).json({ error: 'Error updating company', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const company = await Company.findByPk(req.params.id);
      if (!company) return res.status(404).json({ error: 'Company not found' });
      await company.destroy();
      res.json({ message: 'Company deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting company', details: error });
    }
  }
}
