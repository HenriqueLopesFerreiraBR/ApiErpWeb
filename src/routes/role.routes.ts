import { Router } from 'express';
import { RoleController } from '../controllers/RoleController';
import { AuthMiddleware } from '../middleware/AuthMiddleware';
import { RoleMiddleware } from '../middleware/RoleMiddleware';

const router = Router();
const controller = new RoleController();

// router.use(AuthMiddleware.verifyToken);
// router.use(RoleMiddleware.isAdmin);

router.post('/', controller.create);
router.get('/', controller.getAll);

export default router;
