import { Router } from 'express';
import { SaleController } from '../controllers/SaleController';

const router = Router();
const controller = new SaleController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
