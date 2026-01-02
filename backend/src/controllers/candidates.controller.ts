import { Request, Response, NextFunction } from 'express';
import { candidatesService } from '../services/candidates.service';
import { CreateCandidateDto } from '../models/candidate.model';
import { ValidationException } from '../utils/validators';
import { sanitizeFilePathInResponse } from '../utils/responseFormatter';
import path from 'path';

export class CandidatesController {
  /**
   * Crear un nuevo candidato
   */
  async createCandidate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Verificar que se subió un archivo
      if (!req.file) {
        res.status(400).json({
          success: false,
          message: 'Error de validación',
          errors: {
            cvFile: 'El archivo CV es obligatorio'
          }
        });
        return;
      }

      // Obtener datos del formulario
      const { firstName, lastName, email, phone, address, education, workExperience } = req.body;

      // Parsear JSON strings
      let educationData: any[];
      let workExperienceData: any[];

      try {
        educationData = typeof education === 'string' ? JSON.parse(education) : education;
        workExperienceData = typeof workExperience === 'string' ? JSON.parse(workExperience) : workExperience;
      } catch (error) {
        res.status(400).json({
          success: false,
          message: 'Error de validación',
          errors: {
            education: 'Formato de educación inválido',
            workExperience: 'Formato de experiencia inválido'
          }
        });
        return;
      }

      // Construir DTO
      const candidateData: CreateCandidateDto = {
        firstName: firstName || '',
        lastName: lastName || '',
        email: email || '',
        phone: phone || '',
        address: address || '',
        education: educationData || [],
        workExperience: workExperienceData || []
      };

      // Obtener ruta del archivo (relativa)
      const cvPath = `/uploads/cvs/${req.file.filename}`;

      // Crear candidato
      const candidate = await candidatesService.createCandidate(candidateData, cvPath);

      // Formatear respuesta (sanitizar rutas de archivos)
      res.status(201).json({
        success: true,
        message: 'Candidato añadido exitosamente',
        data: {
          id: candidate.id,
          firstName: candidate.firstName,
          lastName: candidate.lastName,
          email: candidate.email,
          phone: candidate.phone,
          address: candidate.address,
          cvPath: sanitizeFilePathInResponse(candidate.cvPath),
          education: candidate.education,
          workExperience: candidate.workExperience,
          createdAt: candidate.createdAt,
          updatedAt: candidate.updatedAt
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener candidato por ID
   */
  async getCandidateById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'ID de candidato inválido'
        });
        return;
      }

      const candidate = await candidatesService.getCandidateById(id);

      if (!candidate) {
        res.status(404).json({
          success: false,
          message: 'Candidato no encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Candidato obtenido exitosamente',
        data: candidate
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener todos los candidatos
   */
  async getAllCandidates(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const candidates = await candidatesService.getAllCandidates();

      res.json({
        success: true,
        message: 'Candidatos obtenidos exitosamente',
        data: candidates
      });
    } catch (error) {
      next(error);
    }
  }
}

export const candidatesController = new CandidatesController();

