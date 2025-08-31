import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { AuthMiddleware } from '../middleware/AuthMiddleware';
import { RoleMiddleware } from '../middleware/RoleMiddleware';

const router = Router();
const controller = new UserController();

router.post('/register', controller.register);
router.post('/login', controller.login);

router.use(AuthMiddleware.verifyToken);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', RoleMiddleware.hasRole(['Administrador']), controller.update);
router.delete('/:id', RoleMiddleware.hasRole(['Administrador']), controller.delete);

export default router;
