import { Request, Response } from 'express';
import { Service } from '../models';

export class ServiceController {
  async create(req: Request, res: Response) {
    try {
      const service = await Service.create(req.body);
      res.status(201).json(service);
    } catch (error) {
      res.status(400).json({ error: 'Error creating service', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const services = await Service.findAll();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching services', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const service = await Service.findByPk(req.params.id);
      if (!service) return res.status(404).json({ error: 'Service not found' });
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching service', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const service = await Service.findByPk(req.params.id);
      if (!service) return res.status(404).json({ error: 'Service not found' });
      await service.update(req.body);
      res.json(service);
    } catch (error) {
      res.status(400).json({ error: 'Error updating service', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const service = await Service.findByPk(req.params.id);
      if (!service) return res.status(404).json({ error: 'Service not found' });
      await service.destroy();
      res.json({ message: 'Service deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting service', details: error });
    }
  }
}
