// Utilidades de validación - Frontend

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  // Permitir números, espacios, guiones, paréntesis y +
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  const cleaned = phone.replace(/\s/g, '');
  return phoneRegex.test(phone) && cleaned.length >= 8 && cleaned.length <= 20;
}

export function validateRequired(value: any): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateFile(file: File | null): FileValidationResult {
  if (!file) {
    return { valid: false, error: 'El archivo CV es obligatorio' };
  }

  // Validar tamaño (5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB en bytes
  if (file.size > maxSize) {
    return { valid: false, error: 'El archivo excede el tamaño máximo de 5MB' };
  }

  // Validar tipo
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  const allowedExtensions = ['.pdf', '.docx'];
  const ext = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));

  if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(ext)) {
    return { valid: false, error: 'Solo se permiten archivos PDF o DOCX' };
  }

  return { valid: true };
}

export function validateDate(dateString: string): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

export function validateDateRange(startDate: string, endDate: string | null): boolean {
  if (!endDate) return true; // Si no hay fecha de fin, es válido (puede estar en curso)
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return end >= start;
}

export function validateStringLength(value: string, min: number, max: number): boolean {
  return value.length >= min && value.length <= max;
}

/**
 * Sanitizar input para prevenir inyección de código
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  // Eliminar caracteres peligrosos
  let sanitized = input
    .trim()
    .replace(/[<>]/g, '') // Eliminar < y >
    .replace(/javascript:/gi, '') // Eliminar javascript:
    .replace(/on\w+=/gi, '') // Eliminar event handlers
    .replace(/data:/gi, ''); // Eliminar data URIs

  return sanitized;
}

