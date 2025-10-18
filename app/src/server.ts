import express from 'express';
import cors from 'cors';
import { swaggerDoc } from './config/swagger';
import authRoutes from './routes/auth.router'

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

swaggerDoc(app);


export default app;