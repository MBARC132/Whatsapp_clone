import express from 'express';
import dotenv from 'dotenv';
const app = express();
import cors from 'cors';
import mongoose from 'mongoose';
import { messageRoutes } from './routes/messageRoutes.js';
dotenv.config();

app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI,)
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log('MongoDB connection error:', err));

messageRoutes(app)
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});