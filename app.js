import express from 'express';
import doctorRoutes from './api/routes/doctorRoutes.js';
import branchRoutes from './api/routes/branchRoutes.js';
import sessionRoutes from './api/routes/sessionRoutes.js';
import reservationRoutes from './api/routes/reservationRoutes.js';
import cors from'cors';

import workinghoursRoutes from './api/routes/workinghoursRoutes.js';
const app = express();
app.use(cors());

// Alternatively, allow only specific origins
app.use(
    cors({
        origin: 'http://localhost:3000', // Allow only your frontend
        methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
        credentials: true, // Allow cookies and credentials
    })
);

app.use(express.json());

app.use('/doctors', doctorRoutes);
app.use('/branches', branchRoutes);
app.use('/sessions', sessionRoutes);
app.use('/workinghours', workinghoursRoutes);
app.use('/reservations', reservationRoutes);

export default app;
