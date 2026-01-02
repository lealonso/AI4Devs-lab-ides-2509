import multer from 'multer';
import path from 'path';
import { Request } from 'express';
import { isFileNameSafe, generateSafeFileName } from '../utils/fileHandler';
import { logInvalidFileUpload, logPathTraversalAttempt } from '../utils/logger';

// Configurar directorio de destino
const uploadDir = path.join(__dirname, '../uploads/cvs');

// Configurar almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Validar nombre de archivo original
    if (!isFileNameSafe(file.originalname)) {
      logPathTraversalAttempt(file.originalname, req);
      cb(new Error('Nombre de archivo no válido'));
      return;
    }

    // Generar nombre seguro y único
    const safeFileName = generateSafeFileName(file.originalname);
    cb(null, safeFileName);
  }
});

// Filtro de tipos de archivo mejorado
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  
  const allowedExtensions = ['.pdf', '.docx'];
  const ext = path.extname(file.originalname).toLowerCase();

  // Validar extensión
  if (!allowedExtensions.includes(ext)) {
    logInvalidFileUpload(file.originalname, 'Extensión no permitida', req);
    cb(new Error('Solo se permiten archivos PDF o DOCX'));
    return;
  }

  // Validar MIME type
  if (!allowedMimes.includes(file.mimetype)) {
    logInvalidFileUpload(file.originalname, `MIME type no permitido: ${file.mimetype}`, req);
    cb(new Error('Solo se permiten archivos PDF o DOCX'));
    return;
  }

  // Validar nombre de archivo
  if (!isFileNameSafe(file.originalname)) {
    logPathTraversalAttempt(file.originalname, req);
    cb(new Error('Nombre de archivo no válido'));
    return;
  }

  cb(null, true);
};

// Configurar multer
export const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB en bytes
  },
  fileFilter: fileFilter
});

