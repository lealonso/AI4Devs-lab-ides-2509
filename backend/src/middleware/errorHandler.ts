import { Request, Response, NextFunction } from 'express';
import { ValidationException } from '../utils/validators';
import { Prisma } from '@prisma/client';
import { formatErrorResponse, formatValidationErrorResponse } from '../utils/responseFormatter';
import { logSecurityEvent, SecurityEventType } from '../utils/logger';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Error de validación - Verificar de múltiples formas para asegurar captura
  if (err instanceof ValidationException || 
      (err.name === 'ValidationException' && err.errors) ||
      (err.message === 'Error de validación' && err.errors && typeof err.errors === 'object')) {
    // Log si hay muchos errores (posible ataque)
    const errorCount = err.errors ? Object.keys(err.errors).length : 0;
    if (errorCount > 5) {
      logSecurityEvent(SecurityEventType.VALIDATION_ERROR_SUSPICIOUS, {
        errorCount: errorCount,
        errors: err.errors
      }, req);
    }
    
    res.status(400).json(formatValidationErrorResponse(err.errors));
    return;
  }

  // Error de Multer (archivo)
  if (err.code === 'LIMIT_FILE_SIZE') {
    res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: {
        cvFile: 'El archivo excede el tamaño máximo de 5MB'
      }
    });
    return;
  }

  if (err.message && err.message.includes('Solo se permiten archivos PDF o DOCX')) {
    res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: {
        cvFile: 'Solo se permiten archivos PDF o DOCX'
      }
    });
    return;
  }

  // Error de Prisma - Constraint violation (email duplicado, etc.)
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      // Unique constraint violation
      const field = err.meta?.target as string[];
      if (field && field.includes('email')) {
        res.status(400).json({
          success: false,
          message: 'Error de validación',
          errors: {
            email: 'El correo electrónico ya existe'
          }
        });
        return;
      }
    }

    if (err.code === 'P2003') {
      // Foreign key constraint violation
      res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: {
          general: 'Error en las relaciones de datos'
        }
      });
      return;
    }
  }

  // Error de Prisma - Otros errores de base de datos
  if (err instanceof Prisma.PrismaClientUnknownRequestError ||
      err instanceof Prisma.PrismaClientRustPanicError ||
      err instanceof Prisma.PrismaClientInitializationError ||
      err instanceof Prisma.PrismaClientValidationError) {
    console.error('Error de Prisma:', err);
    res.status(500).json({
      success: false,
      message: 'Error de base de datos',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
    return;
  }

  // Error de sintaxis JSON
  if (err instanceof SyntaxError && err.message.includes('JSON')) {
    res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: {
        general: 'Formato de datos inválido'
      }
    });
    return;
  }

  // Error genérico - Solo loguear como DATABASE_ERROR si realmente es un error de BD
  // Si es un error de validación que no se capturó, usar otro tipo de log
  const errorType = err.message === 'Error de validación' 
    ? SecurityEventType.VALIDATION_ERROR_SUSPICIOUS
    : SecurityEventType.DATABASE_ERROR;
  
  logSecurityEvent(errorType, {
    message: err.message,
    name: err.name,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  }, req);
  
  res.status(500).json(formatErrorResponse(err));
};

