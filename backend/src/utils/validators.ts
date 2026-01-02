// Utilidades de validación - Backend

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

export function validateStringLength(value: string, min: number, max: number): boolean {
  return value.length >= min && value.length <= max;
}

export function validateName(name: string): boolean {
  // Solo letras, espacios y guiones
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-]+$/;
  return nameRegex.test(name) && validateStringLength(name, 2, 100);
}

export function validateDate(dateString: string | Date): boolean {
  const date = dateString instanceof Date ? dateString : new Date(dateString);
  return !isNaN(date.getTime());
}

export function validateDateRange(startDate: string | Date, endDate: string | Date | null | undefined): boolean {
  if (!endDate) return true; // Si no hay fecha de fin, es válido (puede estar en curso)
  
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  
  return end >= start;
}

export function sanitizeString(input: string): string {
  return input.trim();
}

export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

export interface ValidationError {
  field: string;
  message: string;
}

export class ValidationException extends Error {
  public errors: Record<string, string>;

  constructor(errors: Record<string, string>) {
    super('Error de validación');
    this.name = 'ValidationException';
    this.errors = errors;
  }
}
