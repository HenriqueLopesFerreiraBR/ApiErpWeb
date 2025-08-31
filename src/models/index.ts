import { sequelize } from '../config/database';
import { User } from './User';
import { Role } from './Role';
import { Category } from './Category';
import { AccountPayable } from './AccountPayable';
import { AccountReceivable } from './AccountReceivable';
import { PaymentMethod } from './PaymentMethod';
import { Employee } from './Employee';
import { Product } from './Product';
import { Client } from './Client';
import { Supplier } from './Supplier';
import { Sale } from './Sale';
import { Service } from './Service';
import { Stock } from './Stock';
import { Company } from './Company';

// === Associations ===

// User & Role
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId' });

// AccountPayable -> Supplier
Supplier.hasMany(AccountPayable, { foreignKey: 'supplierId' });
AccountPayable.belongsTo(Supplier, { foreignKey: 'supplierId' });

// AccountReceivable -> Client
Client.hasMany(AccountReceivable, { foreignKey: 'clientId' });
AccountReceivable.belongsTo(Client, { foreignKey: 'clientId' });

// Sale -> Client
Client.hasMany(Sale, { foreignKey: 'clientId' });
Sale.belongsTo(Client, { foreignKey: 'clientId' });

// Stock -> Product
Product.hasOne(Stock, { foreignKey: 'productId' });
Stock.belongsTo(Product, { foreignKey: 'productId' });

// You can define more as needed

export {
  sequelize,
  User,
  Role,
  Category,
  AccountPayable,
  AccountReceivable,
  PaymentMethod,
  Employee,
  Product,
  Client,
  Supplier,
  Sale,
  Service,
  Stock,
  Company
};
