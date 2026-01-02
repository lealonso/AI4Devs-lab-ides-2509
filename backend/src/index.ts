import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import candidatesRoutes from './routes/candidates.routes';
import { errorHandler } from './middleware/errorHandler';
import { setupSecurityHeaders } from './middleware/security';
import { apiLimiter } from './middleware/rateLimiter';

dotenv.config();

export const app = express();
const port = process.env.PORT || 3010;

// Headers de seguridad HTTP (Helmet)
app.use(setupSecurityHeaders());

// Rate limiting general para la API
app.use('/api', apiLimiter);

// Middleware para parsear JSON (límite de tamaño)
app.use(express.json({ limit: '10mb' }));

// Middleware para parsear formularios (límite de tamaño)
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Configurar CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Servir archivos estáticos desde uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Hola LTI!');
});

// Rutas de la API
app.use('/api/candidates', candidatesRoutes);

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
