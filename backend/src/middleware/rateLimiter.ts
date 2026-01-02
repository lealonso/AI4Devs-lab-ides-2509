// Middleware de rate limiting - Backend
import rateLimit from 'express-rate-limit';
import { logRateLimitExceeded } from '../utils/logger';

/**
 * Rate limiter para creación de candidatos
 * Previene abuso del endpoint
 */
export const createCandidateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // máximo 10 requests por IP
  message: {
    success: false,
    message: 'Demasiadas solicitudes. Por favor, intenta de nuevo más tarde.',
    errors: {
      rateLimit: 'Has excedido el límite de solicitudes. Intenta de nuevo en 15 minutos.'
    }
  },
  standardHeaders: true, // Retornar rate limit info en headers
  legacyHeaders: false,
  skip: (req) => {
    // En desarrollo, permitir más requests
    return process.env.NODE_ENV === 'development';
  },
  handler: (req, res) => {
    // Log del evento de seguridad
    logRateLimitExceeded(req.ip || 'unknown', '/api/candidates', req);
    
    res.status(429).json({
      success: false,
      message: 'Demasiadas solicitudes. Por favor, intenta de nuevo más tarde.',
      errors: {
        rateLimit: 'Has excedido el límite de solicitudes. Intenta de nuevo en 15 minutos.'
      }
    });
  }
});

/**
 * Rate limiter general para la API
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: {
    success: false,
    message: 'Demasiadas solicitudes. Por favor, intenta de nuevo más tarde.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

