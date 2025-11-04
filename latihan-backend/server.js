import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import itemRoutes from './routes/items.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// route utama
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});