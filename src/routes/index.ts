import { Router } from 'express';
import userRoutes from './user.routes';
import roleRoutes from './role.routes';
import productRoutes from './product.routes';
import clientRoutes from './client.routes';
import supplierRoutes from './supplier.routes';
import saleRoutes from './sale.routes';
import accountPayableRoutes from './accountPayable.routes';
import accountReceivableRoutes from './accountReceivable.routes';
import serviceRoutes from './service.routes';
import paymentMethodRoutes from './paymentMethod.routes';
import companyRoutes from './company.routes';
import stockRoutes from './stock.routes';
import employeeRoutes from './employee.routes';

const routes = Router();

routes.use('/users', userRoutes);
routes.use('/roles', roleRoutes);
routes.use('/products', productRoutes);
routes.use('/clients', clientRoutes);
routes.use('/suppliers', supplierRoutes);
routes.use('/sales', saleRoutes);
routes.use('/payables', accountPayableRoutes);
routes.use('/receivables', accountReceivableRoutes);
routes.use('/services', serviceRoutes);
routes.use('/payment-methods', paymentMethodRoutes);
routes.use('/companies', companyRoutes);
routes.use('/stocks', stockRoutes);
routes.use('/employees', employeeRoutes);

export default routes;
