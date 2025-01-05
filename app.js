import express from 'express';
import doctorRoutes from './api/routes/doctorRoutes.js';
import branchRoutes from './api/routes/branchRoutes.js';
import sessionRoutes from './api/routes/sessionRoutes.js';
//import workingHoursRoutes from './api/routes/workingHoursRoutes.js';
//import errorHandler from './utils/errorHandler.js';

const app = express();

app.use(express.json());

app.use('/doctors', doctorRoutes);
app.use('/branches', branchRoutes);
app.use('/sessions', sessionRoutes);

//app.use(errorHandler);

export default app;
