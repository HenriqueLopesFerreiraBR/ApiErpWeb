import { Router } from 'express';
import { SupplierController } from '../controllers/SupplierController';

const router = Router();
const controller = new SupplierController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
