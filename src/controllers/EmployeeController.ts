import { Request, Response } from 'express';
import { Employee } from '../models';

export class EmployeeController {
  async create(req: Request, res: Response) {
    try {
      const employee = await Employee.create(req.body);
      res.status(201).json(employee);
    } catch (error) {
      res.status(400).json({ error: 'Error creating employee', details: error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const employees = await Employee.findAll();
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching employees', details: error });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const employee = await Employee.findByPk(req.params.id);
      if (!employee) return res.status(404).json({ error: 'Employee not found' });
      res.json(employee);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching employee', details: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const employee = await Employee.findByPk(req.params.id);
      if (!employee) return res.status(404).json({ error: 'Employee not found' });
      await employee.update(req.body);
      res.json(employee);
    } catch (error) {
      res.status(400).json({ error: 'Error updating employee', details: error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const employee = await Employee.findByPk(req.params.id);
      if (!employee) return res.status(404).json({ error: 'Employee not found' });
      await employee.destroy();
      res.json({ message: 'Employee deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting employee', details: error });
    }
  }
}
