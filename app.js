import express from 'express';
import doctorRoutes from './api/routes/doctorRoutes.js';
import branchRoutes from './api/routes/branchRoutes.js';
import sessionRoutes from './api/routes/sessionRoutes.js';
import healthRoutes from './api/routes/healthRoutes.js';
import reservationRoutes from './api/routes/reservationRoutes.js';
import cors from'cors';
import "dotenv/config"

import workinghoursRoutes from './api/routes/workinghoursRoutes.js';
const app = express();
app.use(cors());

const allowedOrigins = [process.env.FRONTURL, 'http://localhost:3000'];

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE'], 
        credentials: true, 
    })
);

app.options('*', cors()); // Handle preflight requests

app.use(express.json());

app.use('/doctors', doctorRoutes);
app.use('/health', healthRoutes);
app.use('/branches', branchRoutes);
app.use('/sessions', sessionRoutes);
app.use('/workinghours', workinghoursRoutes);
app.use('/reservations', reservationRoutes);

export default app;
