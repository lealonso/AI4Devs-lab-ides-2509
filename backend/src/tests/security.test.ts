// Tests unitarios de seguridad - Backend
import { describe, it, expect } from '@jest/globals';
import {
  sanitizeString,
  sanitizeEmail,
  sanitizePhone,
  sanitizeAddress,
  sanitizeFileName,
  validateFilePath,
  sanitizeInput
} from '../utils/sanitizer';
import {
  isFileNameSafe,
  generateSafeFileName,
  validateDestinationPath,
  validateFileIntegrity,
  getSafeRelativePath
} from '../utils/fileHandler';
import { formatErrorResponse, sanitizeFilePathInResponse } from '../utils/responseFormatter';

describe('Sanitización de Datos', () => {
  describe('sanitizeString', () => {
    it('debe eliminar caracteres HTML/JavaScript', () => {
      const input = '<script>alert("xss")</script>';
      const result = sanitizeString(input);
      expect(result).not.toContain('<script>');
      expect(result).not.toContain('</script>');
    });

    it('debe limitar la longitud', () => {
      const input = 'a'.repeat(200);
      const result = sanitizeString(input, 100);
      expect(result.length).toBeLessThanOrEqual(100);
    });

    it('debe hacer trim de espacios', () => {
      const input = '  test  ';
      const result = sanitizeString(input);
      expect(result).toBe('test');
    });
  });

  describe('sanitizeEmail', () => {
    it('debe normalizar a minúsculas', () => {
      const input = 'TEST@EXAMPLE.COM';
      const result = sanitizeEmail(input);
      expect(result).toBe('test@example.com');
    });

    it('debe eliminar caracteres peligrosos', () => {
      const input = 'test<script>@example.com';
      const result = sanitizeEmail(input);
      expect(result).not.toContain('<script>');
    });
  });

  describe('sanitizePhone', () => {
    it('debe eliminar caracteres no permitidos', () => {
      const input = '+34 600<script>123-456';
      const result = sanitizePhone(input);
      expect(result).not.toContain('<script>');
    });

    it('debe mantener formato válido', () => {
      const input = '+34 600 123 456';
      const result = sanitizePhone(input);
      expect(result).toContain('+34');
      expect(result).toContain('600');
    });
  });

  describe('sanitizeFileName', () => {
    it('debe eliminar path traversal', () => {
      const input = '../../../etc/passwd';
      const result = sanitizeFileName(input);
      expect(result).not.toContain('..');
      expect(result).not.toContain('/');
    });

    it('debe eliminar caracteres peligrosos', () => {
      const input = 'file<script>.pdf';
      const result = sanitizeFileName(input);
      expect(result).not.toContain('<script>');
    });

    it('debe reemplazar espacios con guiones bajos', () => {
      const input = 'my file name.pdf';
      const result = sanitizeFileName(input);
      expect(result).not.toContain(' ');
    });
  });

  describe('sanitizeInput', () => {
    it('debe eliminar tags HTML', () => {
      const input = '<div>test</div>';
      const result = sanitizeInput(input);
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });

    it('debe eliminar javascript:', () => {
      const input = 'javascript:alert(1)';
      const result = sanitizeInput(input);
      expect(result).not.toContain('javascript:');
    });
  });
});

describe('Manejo Seguro de Archivos', () => {
  describe('isFileNameSafe', () => {
    it('debe rechazar nombres con path traversal', () => {
      expect(isFileNameSafe('../file.pdf')).toBe(false);
      expect(isFileNameSafe('~/file.pdf')).toBe(false);
    });

    it('debe rechazar nombres con caracteres peligrosos', () => {
      expect(isFileNameSafe('file<script>.pdf')).toBe(false);
      expect(isFileNameSafe('file:test.pdf')).toBe(false);
    });

    it('debe aceptar nombres válidos', () => {
      expect(isFileNameSafe('cv_test.pdf')).toBe(true);
      expect(isFileNameSafe('documento-123.docx')).toBe(true);
    });
  });

  describe('generateSafeFileName', () => {
    it('debe generar nombres únicos', () => {
      const name1 = generateSafeFileName('test.pdf');
      const name2 = generateSafeFileName('test.pdf');
      expect(name1).not.toBe(name2);
    });

    it('debe preservar la extensión', () => {
      const result = generateSafeFileName('test.pdf');
      expect(result).toContain('.pdf');
    });

    it('debe generar nombres seguros', () => {
      const result = generateSafeFileName('../../../etc/passwd');
      expect(result).not.toContain('..');
      expect(result).not.toContain('/');
    });
  });
});

describe('Formateo Seguro de Respuestas', () => {
  describe('formatErrorResponse', () => {
    it('debe ocultar detalles en producción', () => {
      process.env.NODE_ENV = 'production';
      const error = new Error('Error detallado');
      const result = formatErrorResponse(error);
      
      expect(result.message).toBe('Error interno del servidor');
      expect(result.error).toBeUndefined();
    });

    it('debe mostrar detalles en desarrollo', () => {
      process.env.NODE_ENV = 'development';
      const error = new Error('Error detallado');
      const result = formatErrorResponse(error);
      
      expect(result.message).toBe('Error detallado');
      expect(result.error).toBe('Error detallado');
    });
  });

  describe('sanitizeFilePathInResponse', () => {
    it('debe mantener rutas relativas de uploads', () => {
      const path = '/uploads/cvs/cv_test.pdf';
      const result = sanitizeFilePathInResponse(path);
      expect(result).toBe(path);
    });

    it('debe sanitizar rutas absolutas', () => {
      const path = '/home/user/uploads/cvs/cv_test.pdf';
      const result = sanitizeFilePathInResponse(path);
      expect(result).toContain('/uploads/cvs/');
      expect(result).toContain('cv_test.pdf');
    });
  });
});

