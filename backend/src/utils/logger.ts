// Utilidades de logging de seguridad - Backend

export enum SecurityEventType {
  FILE_UPLOAD_INVALID = 'FILE_UPLOAD_INVALID',
  PATH_TRAVERSAL_ATTEMPT = 'PATH_TRAVERSAL_ATTEMPT',
  VALIDATION_ERROR_SUSPICIOUS = 'VALIDATION_ERROR_SUSPICIOUS',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  UNAUTHORIZED_ACCESS = 'UNAUTHORIZED_ACCESS',
  DATABASE_ERROR = 'DATABASE_ERROR',
  FILE_OPERATION_ERROR = 'FILE_OPERATION_ERROR'
}

export interface SecurityEvent {
  type: SecurityEventType;
  timestamp: Date;
  ip?: string;
  userAgent?: string;
  details: any;
}

/**
 * Registrar evento de seguridad
 */
export function logSecurityEvent(
  type: SecurityEventType,
  details: any,
  req?: any
): void {
  const event: SecurityEvent = {
    type,
    timestamp: new Date(),
    details
  };

  if (req) {
    event.ip = req.ip || req.connection?.remoteAddress;
    event.userAgent = req.get('user-agent');
  }

  // En desarrollo, usar console.warn
  // En producción, debería enviarse a un sistema de logging
  console.warn(`[SECURITY] ${type}:`, {
    timestamp: event.timestamp.toISOString(),
    ip: event.ip,
    userAgent: event.userAgent,
    details: event.details
  });

  // TODO: En producción, enviar a sistema de logging (Sentry, Loggly, etc.)
}

/**
 * Registrar intento de carga de archivo inválido
 */
export function logInvalidFileUpload(
  fileName: string,
  reason: string,
  req?: any
): void {
  logSecurityEvent(
    SecurityEventType.FILE_UPLOAD_INVALID,
    {
      fileName,
      reason
    },
    req
  );
}

/**
 * Registrar intento de path traversal
 */
export function logPathTraversalAttempt(
  fileName: string,
  req?: any
): void {
  logSecurityEvent(
    SecurityEventType.PATH_TRAVERSAL_ATTEMPT,
    {
      fileName,
      message: 'Intento de path traversal detectado'
    },
    req
  );
}

/**
 * Registrar error de validación sospechoso
 */
export function logSuspiciousValidationError(
  errors: Record<string, string>,
  req?: any
): void {
  logSecurityEvent(
    SecurityEventType.VALIDATION_ERROR_SUSPICIOUS,
    {
      errors,
      message: 'Múltiples errores de validación sospechosos'
    },
    req
  );
}

/**
 * Registrar exceso de rate limit
 */
export function logRateLimitExceeded(
  ip: string,
  endpoint: string,
  req?: any
): void {
  logSecurityEvent(
    SecurityEventType.RATE_LIMIT_EXCEEDED,
    {
      ip,
      endpoint,
      message: 'Rate limit excedido'
    },
    req
  );
}

