import express from 'express';
import cors from 'cors';
import applications from './routes/applications.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/applications', applications);
app.use(errorHandler);

export default app;
