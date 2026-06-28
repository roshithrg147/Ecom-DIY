import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const app = express();
const port = process.env.PORT || 4001;

// Middleware
app.use(cors());
app.use(express.json());

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
}

// Database connection
const pool = new Pool({
  user: process.env.DB_USER || 'ecom_user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'ecom_db',
  password: requireEnv('DB_PASSWORD'),
  port: parseInt(process.env.DB_PORT || '5432', 10),
});

// Routes
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'healthy', service: 'product-catalog' });
});

app.get('/api/products', async (req: Request, res: Response) => {
  try {
    // Placeholder logic for MVP
    res.status(200).json([
      { id: '1', name: 'Quantum Pro Headset', price: 299.00, category: 'Electronics' },
      { id: '2', name: 'Smart Watch X', price: 199.00, category: 'Wearables' },
    ]);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Product Catalog service running on port ${port}`);
});
