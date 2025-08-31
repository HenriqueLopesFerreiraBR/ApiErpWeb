import { Request, Response } from 'express';
import { Client } from '../models';

export class ClientController {
  async create(req: Request, res: Response) {
    try {
      const client = await Client.create(req.body);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ error: 'Error creating client', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    const clients = await Client.findAll();
    res.json(clients);
  }

  async getById(req: Request, res: Response) {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ error: 'Client not found' });
    res.json(client);
  }

  async update(req: Request, res: Response) {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ error: 'Client not found' });
    await client.update(req.body);
    res.json(client);
  }

  async delete(req: Request, res: Response) {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ error: 'Client not found' });
    await client.destroy();
    res.json({ message: 'Client deleted' });
  }
}
