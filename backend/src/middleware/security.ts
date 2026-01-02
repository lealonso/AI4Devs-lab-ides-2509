// Middleware de seguridad HTTP - Backend
import helmet from 'helmet';

/**
 * Configurar headers de seguridad HTTP usando Helmet
 */
export function setupSecurityHeaders() {
  return helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
      },
    },
    crossOriginEmbedderPolicy: false, // Deshabilitar para desarrollo
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    }
  });
}

/**
 * Headers de seguridad adicionales (si no se usa Helmet completo)
 */
export function additionalSecurityHeaders() {
  return (req: any, res: any, next: any) => {
    // X-Content-Type-Options: nosniff
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // X-Frame-Options: DENY
    res.setHeader('X-Frame-Options', 'DENY');
    
    // X-XSS-Protection: 1; mode=block
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Referrer-Policy
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    // Permissions-Policy
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    
    next();
  };
}

