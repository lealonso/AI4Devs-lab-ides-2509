import { PrismaClient, Candidate, Education, WorkExperience } from '@prisma/client';
import { CreateCandidateDto, EducationInput, WorkExperienceInput } from '../models/candidate.model';
import {
  validateEmail,
  validatePhone,
  validateRequired,
  validateStringLength,
  validateName,
  validateDate,
  validateDateRange,
  sanitizeString,
  sanitizeEmail,
  ValidationException
} from '../utils/validators';
import {
  sanitizeString as sanitizeStringSecure,
  sanitizeEmail as sanitizeEmailSecure,
  sanitizePhone,
  sanitizeAddress
} from '../utils/sanitizer';
import fs from 'fs/promises';
import path from 'path';

const prisma = new PrismaClient();

export class CandidatesService {
  /**
   * Validar unicidad de email
   */
  async isEmailUnique(email: string): Promise<boolean> {
    const existing = await prisma.candidate.findUnique({
      where: { email: sanitizeEmail(email) }
    });
    return !existing;
  }

  /**
   * Validar datos del candidato
   */
  async validateCandidateData(data: CreateCandidateDto): Promise<void> {
    const errors: Record<string, string> = {};

    // Validar firstName
    if (!validateRequired(data.firstName)) {
      errors.firstName = 'El nombre es obligatorio';
    } else if (!validateName(data.firstName)) {
      errors.firstName = 'El nombre debe tener entre 2 y 100 caracteres y solo contener letras, espacios y guiones';
    }

    // Validar lastName
    if (!validateRequired(data.lastName)) {
      errors.lastName = 'El apellido es obligatorio';
    } else if (!validateName(data.lastName)) {
      errors.lastName = 'El apellido debe tener entre 2 y 100 caracteres y solo contener letras, espacios y guiones';
    }

    // Validar email
    if (!validateRequired(data.email)) {
      errors.email = 'El correo electrónico es obligatorio';
    } else if (!validateEmail(data.email)) {
      errors.email = 'El formato del correo electrónico no es válido';
    } else if (!validateStringLength(data.email, 1, 255)) {
      errors.email = 'El correo electrónico no puede exceder 255 caracteres';
    } else {
      const isUnique = await this.isEmailUnique(data.email);
      if (!isUnique) {
        errors.email = 'El correo electrónico ya existe';
      }
    }

    // Validar phone
    if (!validateRequired(data.phone)) {
      errors.phone = 'El teléfono es obligatorio';
    } else if (!validatePhone(data.phone)) {
      errors.phone = 'El teléfono debe tener entre 8 y 20 caracteres y formato válido';
    }

    // Validar address
    if (!validateRequired(data.address)) {
      errors.address = 'La dirección es obligatoria';
    } else if (!validateStringLength(data.address, 10, 500)) {
      errors.address = 'La dirección debe tener entre 10 y 500 caracteres';
    }

    // Validar education
    if (!data.education || data.education.length === 0) {
      errors.education = 'Debe agregar al menos un registro de educación';
    } else {
      data.education.forEach((edu, index) => {
        if (!validateRequired(edu.institution)) {
          errors[`education_${index}_institution`] = 'La institución es obligatoria';
        } else if (!validateStringLength(edu.institution, 1, 200)) {
          errors[`education_${index}_institution`] = 'La institución no puede exceder 200 caracteres';
        }

        if (!validateRequired(edu.degree)) {
          errors[`education_${index}_degree`] = 'El título/grado es obligatorio';
        } else if (!validateStringLength(edu.degree, 1, 200)) {
          errors[`education_${index}_degree`] = 'El título/grado no puede exceder 200 caracteres';
        }

        if (!validateRequired(edu.fieldOfStudy)) {
          errors[`education_${index}_fieldOfStudy`] = 'El campo de estudio es obligatorio';
        } else if (!validateStringLength(edu.fieldOfStudy, 1, 200)) {
          errors[`education_${index}_fieldOfStudy`] = 'El campo de estudio no puede exceder 200 caracteres';
        }

        if (!validateRequired(edu.startDate)) {
          errors[`education_${index}_startDate`] = 'La fecha de inicio es obligatoria';
        } else if (!validateDate(edu.startDate)) {
          errors[`education_${index}_startDate`] = 'La fecha de inicio no es válida';
        }

        if (edu.endDate && !validateDate(edu.endDate)) {
          errors[`education_${index}_endDate`] = 'La fecha de fin no es válida';
        } else if (edu.endDate && !validateDateRange(edu.startDate, edu.endDate)) {
          errors[`education_${index}_endDate`] = 'La fecha de fin debe ser posterior a la fecha de inicio';
        }
      });
    }

    // Validar workExperience
    if (!data.workExperience || data.workExperience.length === 0) {
      errors.workExperience = 'Debe agregar al menos un registro de experiencia laboral';
    } else {
      data.workExperience.forEach((exp, index) => {
        if (!validateRequired(exp.company)) {
          errors[`workExperience_${index}_company`] = 'La empresa es obligatoria';
        } else if (!validateStringLength(exp.company, 1, 200)) {
          errors[`workExperience_${index}_company`] = 'La empresa no puede exceder 200 caracteres';
        }

        if (!validateRequired(exp.position)) {
          errors[`workExperience_${index}_position`] = 'La posición es obligatoria';
        } else if (!validateStringLength(exp.position, 1, 200)) {
          errors[`workExperience_${index}_position`] = 'La posición no puede exceder 200 caracteres';
        }

        if (exp.description && !validateStringLength(exp.description, 0, 2000)) {
          errors[`workExperience_${index}_description`] = 'La descripción no puede exceder 2000 caracteres';
        }

        if (!validateRequired(exp.startDate)) {
          errors[`workExperience_${index}_startDate`] = 'La fecha de inicio es obligatoria';
        } else if (!validateDate(exp.startDate)) {
          errors[`workExperience_${index}_startDate`] = 'La fecha de inicio no es válida';
        }

        if (exp.endDate && !validateDate(exp.endDate)) {
          errors[`workExperience_${index}_endDate`] = 'La fecha de fin no es válida';
        } else if (exp.endDate && !validateDateRange(exp.startDate, exp.endDate)) {
          errors[`workExperience_${index}_endDate`] = 'La fecha de fin debe ser posterior a la fecha de inicio';
        }
      });
    }

    if (Object.keys(errors).length > 0) {
      throw new ValidationException(errors);
    }
  }

  /**
   * Procesar y validar datos de educación
   */
  processEducationData(educationData: any[]): EducationInput[] {
    return educationData.map(edu => ({
      institution: sanitizeStringSecure(edu.institution, 200),
      degree: sanitizeStringSecure(edu.degree, 200),
      fieldOfStudy: sanitizeStringSecure(edu.fieldOfStudy, 200),
      startDate: new Date(edu.startDate),
      endDate: edu.endDate ? new Date(edu.endDate) : undefined
    }));
  }

  /**
   * Procesar y validar datos de experiencia
   */
  processExperienceData(experienceData: any[]): WorkExperienceInput[] {
    return experienceData.map(exp => ({
      company: sanitizeStringSecure(exp.company, 200),
      position: sanitizeStringSecure(exp.position, 200),
      description: exp.description ? sanitizeStringSecure(exp.description, 2000) : undefined,
      startDate: new Date(exp.startDate),
      endDate: exp.endDate ? new Date(exp.endDate) : undefined
    }));
  }

  /**
   * Eliminar archivo del sistema de archivos
   */
  async deleteFile(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      console.error(`Error al eliminar archivo ${filePath}:`, error);
    }
  }

  /**
   * Crear candidato con todas sus relaciones
   */
  async createCandidate(data: CreateCandidateDto, cvPath: string): Promise<Candidate & { education: Education[], workExperience: WorkExperience[] }> {
    // Validar datos
    await this.validateCandidateData(data);

    // Procesar datos
    const processedEducation = this.processEducationData(data.education);
    const processedExperience = this.processExperienceData(data.workExperience);

    // Sanitizar datos del candidato con funciones seguras
    const candidateData = {
      firstName: sanitizeStringSecure(data.firstName, 100),
      lastName: sanitizeStringSecure(data.lastName, 100),
      email: sanitizeEmailSecure(data.email),
      phone: sanitizePhone(data.phone),
      address: sanitizeAddress(data.address, 500),
      cvPath: cvPath
    };

    try {
      // Usar transacción para asegurar atomicidad
      const result = await prisma.$transaction(async (tx) => {
        // Crear candidato
        const candidate = await tx.candidate.create({
          data: {
            ...candidateData,
            education: {
              create: processedEducation
            },
            workExperience: {
              create: processedExperience
            }
          },
          include: {
            education: true,
            workExperience: true
          }
        });

        return candidate;
      });

      return result;
    } catch (error: any) {
      // Si falla la transacción, eliminar el archivo
      await this.deleteFile(cvPath);
      
      // Re-lanzar el error
      throw error;
    }
  }

  /**
   * Obtener candidato por ID
   */
  async getCandidateById(id: number): Promise<Candidate & { education: Education[], workExperience: WorkExperience[] } | null> {
    return prisma.candidate.findUnique({
      where: { id },
      include: {
        education: true,
        workExperience: true
      }
    });
  }

  /**
   * Obtener todos los candidatos
   */
  async getAllCandidates(): Promise<(Candidate & { education: Education[], workExperience: WorkExperience[] })[]> {
    return prisma.candidate.findMany({
      include: {
        education: true,
        workExperience: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }
}

export const candidatesService = new CandidatesService();

