import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || '*' }));

app.use('/api', authRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Darasa la EAC API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
