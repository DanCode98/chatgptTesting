import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import adminUsersRoutes from './routes/adminUsersRoutes.js';
import eventsRoutes from './routes/eventsRoutes.js';
import registrationsRoutes from './routes/registrationsRoutes.js';
import validationRoutes from './routes/validationRoutes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/admin-users', adminUsersRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api', registrationsRoutes);
app.use('/api', validationRoutes);

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  const message = err.message || 'Error interno';
  if (status >= 500) {
    console.error(err);
  }
  res.status(status).json({ message });
});

export default app;
