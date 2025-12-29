import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import screenerRoutes from './routes/screener';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/screener', screenerRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Stock Screener API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
