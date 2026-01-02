// Utilidades para manejo seguro de archivos - Backend
import path from 'path';
import fs from 'fs/promises';
import { sanitizeFileName, validateFilePath } from './sanitizer';

/**
 * Validar que el nombre de archivo es seguro
 */
export function isFileNameSafe(fileName: string): boolean {
  if (!fileName || typeof fileName !== 'string') {
    return false;
  }

  // Verificar que no contiene path traversal
  if (fileName.includes('..') || fileName.includes('~')) {
    return false;
  }

  // Verificar que no contiene caracteres peligrosos
  const dangerousChars = ['/', '\\', ':', '*', '?', '"', '<', '>', '|'];
  if (dangerousChars.some(char => fileName.includes(char))) {
    return false;
  }

  // Verificar que no es una ruta absoluta
  if (path.isAbsolute(fileName)) {
    return false;
  }

  return true;
}

/**
 * Generar nombre de archivo seguro y único
 */
export function generateSafeFileName(originalName: string): string {
  // Obtener extensión
  const ext = path.extname(originalName).toLowerCase();
  
  // Sanitizar nombre base
  const baseName = path.basename(originalName, ext);
  const sanitizedBase = sanitizeFileName(baseName);
  
  // Generar nombre único: timestamp + random + extensión
  const timestamp = Date.now();
  const random = Math.round(Math.random() * 1E9);
  const safeName = `cv_${timestamp}_${random}${ext}`;
  
  return safeName;
}

/**
 * Validar que la ruta de destino está dentro del directorio permitido
 */
export async function validateDestinationPath(
  filePath: string,
  allowedDir: string
): Promise<boolean> {
  try {
    const resolvedPath = path.resolve(filePath);
    const resolvedAllowedDir = path.resolve(allowedDir);

    // Verificar que la ruta está dentro del directorio permitido
    if (!resolvedPath.startsWith(resolvedAllowedDir)) {
      return false;
    }

    // Verificar que el directorio existe
    await fs.access(resolvedAllowedDir);
    
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Validar que un archivo no está corrupto (básico)
 */
export async function validateFileIntegrity(filePath: string): Promise<boolean> {
  try {
    const stats = await fs.stat(filePath);
    
    // Verificar que el archivo existe y tiene tamaño > 0
    if (!stats.isFile() || stats.size === 0) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Obtener ruta relativa segura para respuestas
 */
export function getSafeRelativePath(filePath: string, baseDir: string): string {
  try {
    const resolvedPath = path.resolve(filePath);
    const resolvedBase = path.resolve(baseDir);

    if (resolvedPath.startsWith(resolvedBase)) {
      // Retornar ruta relativa desde baseDir
      return path.relative(resolvedBase, resolvedPath).replace(/\\/g, '/');
    }

    // Si no está en el directorio base, retornar solo el nombre del archivo
    return path.basename(filePath);
  } catch (error) {
    return path.basename(filePath);
  }
}

