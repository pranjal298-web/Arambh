import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { apiLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/auth.routes.js';
import veteranRoutes from './routes/veteran.routes.js';
import resumeRoutes from './routes/resume.routes.js';
import skillRoutes from './routes/skill.routes.js';
import credentialRoutes from './routes/credential.routes.js';
import careerRoutes from './routes/career.routes.js';
import calculatorRoutes from './routes/calculator.routes.js';
import mentorRoutes from './routes/mentor.routes.js';
import mentorshipRoutes from './routes/mentorship.routes.js';
import familyRoutes from './routes/family.routes.js';
import communityRoutes from './routes/community.routes.js';
import employerRoutes from './routes/employer.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import notificationRoutes from './routes/notification.routes.js';

const app = express();
app.disable('x-powered-by');

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const configuredOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = Array.from(
  new Set([...configuredOrigins, 'http://localhost:5173', 'http://127.0.0.1:5173'])
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin not allowed by CORS policy.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use('/api', apiLimiter);

const healthPayload = () => ({
  status: 'healthy',
  timestamp: new Date().toISOString(),
  service: 'Arambh Skills-to-Career API',
  version: '1.0.0',
  simulationMode: process.env.AI_SIMULATION_MODE !== 'false',
  demoDataOnly: true,
});

app.get('/api/health', (req, res) => res.json(healthPayload()));
app.get('/health', (req, res) => res.json(healthPayload()));

app.use('/api/auth', authRoutes);
app.use('/api/veterans', veteranRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/credentials', credentialRoutes);
app.use('/api/career', careerRoutes);
app.use('/api/calculators', calculatorRoutes);
app.use('/api/mentors', mentorRoutes);
app.use('/api/mentorship-requests', mentorshipRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/employers', employerRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

app.use(errorHandler);

export default app;
