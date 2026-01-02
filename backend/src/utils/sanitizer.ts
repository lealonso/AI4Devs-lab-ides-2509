// Utilidades de sanitización de datos - Backend

/**
 * Sanitizar string general
 * Elimina caracteres peligrosos, escapa HTML/JS, y limita longitud
 */
export function sanitizeString(input: string, maxLength?: number): string {
  if (typeof input !== 'string') {
    return '';
  }

  let sanitized = input.trim();

  // Eliminar caracteres de control y caracteres peligrosos
  sanitized = sanitized.replace(/[\x00-\x1F\x7F]/g, '');

  // Escapar caracteres HTML/JavaScript básicos
  sanitized = sanitized
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');

  // Limitar longitud si se especifica
  if (maxLength && sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }

  return sanitized;
}

/**
 * Sanitizar email
 * Normaliza a minúsculas y valida formato básico
 */
export function sanitizeEmail(email: string): string {
  if (typeof email !== 'string') {
    return '';
  }

  // Normalizar a minúsculas y trim
  let sanitized = email.toLowerCase().trim();

  // Eliminar caracteres peligrosos pero mantener formato de email válido
  sanitized = sanitized.replace(/[^\w@.-]/g, '');

  return sanitized;
}

/**
 * Sanitizar teléfono
 * Elimina caracteres no permitidos y normaliza
 */
export function sanitizePhone(phone: string): string {
  if (typeof phone !== 'string') {
    return '';
  }

  // Permitir solo números, espacios, guiones, paréntesis y +
  let sanitized = phone.replace(/[^\d\s\-\+\(\)]/g, '');

  // Normalizar espacios múltiples
  sanitized = sanitized.replace(/\s+/g, ' ').trim();

  return sanitized;
}

/**
 * Sanitizar dirección
 * Escapa caracteres especiales y limita longitud
 */
export function sanitizeAddress(address: string, maxLength: number = 500): string {
  if (typeof address !== 'string') {
    return '';
  }

  let sanitized = address.trim();

  // Escapar caracteres especiales pero mantener legibilidad
  sanitized = sanitized
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');

  // Limitar longitud
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }

  return sanitized;
}

/**
 * Sanitizar nombre de archivo
 * Elimina path traversal y caracteres peligrosos
 */
export function sanitizeFileName(fileName: string): string {
  if (typeof fileName !== 'string') {
    return 'file';
  }

  // Eliminar path traversal patterns
  let sanitized = fileName
    .replace(/\.\./g, '') // Eliminar ..
    .replace(/~/g, '') // Eliminar ~
    .replace(/\//g, '_') // Reemplazar / con _
    .replace(/\\/g, '_') // Reemplazar \ con _
    .replace(/:/g, '_') // Reemplazar : con _
    .replace(/\*/g, '_') // Reemplazar * con _
    .replace(/\?/g, '_') // Reemplazar ? con _
    .replace(/"/g, '_') // Reemplazar " con _
    .replace(/</g, '_') // Reemplazar < con _
    .replace(/>/g, '_') // Reemplazar > con _
    .replace(/\|/g, '_'); // Reemplazar | con _

  // Eliminar espacios múltiples y reemplazar con guión bajo
  sanitized = sanitized.replace(/\s+/g, '_').trim();

  // Eliminar caracteres de control
  sanitized = sanitized.replace(/[\x00-\x1F\x7F]/g, '');

  // Si queda vacío, usar nombre por defecto
  if (!sanitized || sanitized.length === 0) {
    sanitized = 'file';
  }

  return sanitized;
}

/**
 * Validar que una ruta no contenga path traversal
 */
export function validateFilePath(filePath: string, allowedDir: string): boolean {
  if (typeof filePath !== 'string' || typeof allowedDir !== 'string') {
    return false;
  }

  const path = require('path');
  const resolvedPath = path.resolve(filePath);
  const resolvedAllowedDir = path.resolve(allowedDir);

  // Verificar que la ruta resuelta esté dentro del directorio permitido
  return resolvedPath.startsWith(resolvedAllowedDir);
}

/**
 * Sanitizar input para prevenir inyección de código
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  // Eliminar caracteres peligrosos para inyección
  let sanitized = input
    .trim()
    .replace(/[<>]/g, '') // Eliminar < y >
    .replace(/javascript:/gi, '') // Eliminar javascript:
    .replace(/on\w+=/gi, '') // Eliminar event handlers
    .replace(/data:/gi, ''); // Eliminar data URIs

  return sanitized;
}

