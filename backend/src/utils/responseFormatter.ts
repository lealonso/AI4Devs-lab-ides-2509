// Utilidades para formateo seguro de respuestas - Backend

const isProduction = process.env.NODE_ENV === 'production';

/**
 * Formatear respuesta de error de forma segura
 * No expone información sensible en producción
 */
export function formatErrorResponse(
  error: Error,
  customMessage?: string
): {
  success: false;
  message: string;
  error?: string;
} {
  const message = customMessage || (isProduction 
    ? 'Error interno del servidor' 
    : error.message);

  const response: {
    success: false;
    message: string;
    error?: string;
  } = {
    success: false,
    message
  };

  // Solo incluir detalles técnicos en desarrollo
  if (!isProduction && error.message) {
    response.error = error.message;
  }

  return response;
}

/**
 * Formatear respuesta de error de validación
 */
export function formatValidationErrorResponse(
  errors: Record<string, string>
): {
  success: false;
  message: string;
  errors: Record<string, string>;
} {
  return {
    success: false,
    message: 'Error de validación',
    errors
  };
}

/**
 * Sanitizar ruta de archivo en respuesta
 * No exponer rutas internas completas
 */
export function sanitizeFilePathInResponse(filePath: string): string {
  // Si es una ruta relativa que empieza con /uploads, mantenerla
  if (filePath.startsWith('/uploads/')) {
    return filePath;
  }

  // Si es una ruta absoluta, extraer solo la parte relativa
  const path = require('path');
  const basename = path.basename(filePath);
  return `/uploads/cvs/${basename}`;
}

/**
 * Filtrar datos sensibles de respuestas
 */
export function filterSensitiveData(data: any): any {
  if (!data || typeof data !== 'object') {
    return data;
  }

  const filtered = { ...data };

  // No incluir stack traces
  if (filtered.stack) {
    delete filtered.stack;
  }

  // Sanitizar rutas de archivos
  if (filtered.cvPath) {
    filtered.cvPath = sanitizeFilePathInResponse(filtered.cvPath);
  }

  // No incluir detalles internos de base de datos
  if (filtered.meta) {
    delete filtered.meta;
  }

  return filtered;
}

