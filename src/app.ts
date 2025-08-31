import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './config/database';
import routes from './routes/index';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api', routes);

const PORT = process.env.PORT || 3005;

sequelize.sync({ force: false }).then(() => {
  console.log('📦 Database synced');
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
