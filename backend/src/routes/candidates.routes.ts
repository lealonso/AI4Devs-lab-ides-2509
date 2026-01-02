import { Router } from 'express';
import { candidatesController } from '../controllers/candidates.controller';
import { upload } from '../middleware/upload';
import { createCandidateLimiter } from '../middleware/rateLimiter';

const router = Router();

// POST /api/candidates - Crear nuevo candidato (con rate limiting)
router.post('/', createCandidateLimiter, upload.single('cvFile'), candidatesController.createCandidate.bind(candidatesController));

// GET /api/candidates/:id - Obtener candidato por ID
router.get('/:id', candidatesController.getCandidateById.bind(candidatesController));

// GET /api/candidates - Obtener todos los candidatos
router.get('/', candidatesController.getAllCandidates.bind(candidatesController));

export default router;

