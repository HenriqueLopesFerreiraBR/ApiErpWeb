import { Router } from 'express';
import { AccountPayableController } from '../controllers/AccountPayableController';

const router = Router();
const controller = new AccountPayableController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
