import { Router } from 'express';
import { ServiceController } from '../controllers/ServiceController';

const router = Router();
const controller = new ServiceController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
