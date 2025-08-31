import { Router } from 'express';
import { StockController } from '../controllers/StockController';

const router = Router();
const controller = new StockController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
