import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import userRoutes from './routes/user.routes';

const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true, // <--- allows cookies
}));

app.use(express.json());

// Routes
app.use('/api/user', userRoutes)

mongoose.connect(process.env.MONGO_URI!)
  .then(() => app.listen(5000, () => console.log('Server running on port 5000')))
  .catch(err => console.error(err));
