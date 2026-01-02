// Tests unitarios para candidatos - Backend
import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { CandidatesService } from '../services/candidates.service';
import { CreateCandidateDto } from '../models/candidate.model';
import { ValidationException } from '../utils/validators';
import { PrismaClient } from '@prisma/client';

// Mock de Prisma
jest.mock('@prisma/client', () => {
  const mockPrisma = {
    candidate: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
    },
    $transaction: jest.fn(),
  };
  return {
    PrismaClient: jest.fn(() => mockPrisma),
  };
});

// Mock de fs
jest.mock('fs/promises', () => ({
  unlink: jest.fn(),
}));

describe('CandidatesService', () => {
  let service: CandidatesService;
  let mockPrisma: any;

  beforeEach(() => {
    service = new CandidatesService();
    mockPrisma = new PrismaClient();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('isEmailUnique', () => {
    it('debe retornar true si el email no existe', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      const result = await service.isEmailUnique('test@example.com');
      
      expect(result).toBe(true);
      expect(mockPrisma.candidate.findUnique).toHaveBeenCalledWith({
        where: { email: 'test@example.com' }
      });
    });

    it('debe retornar false si el email ya existe', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue({ id: 1, email: 'test@example.com' });
      
      const result = await service.isEmailUnique('test@example.com');
      
      expect(result).toBe(false);
    });
  });

  describe('validateCandidateData', () => {
    const validCandidateData: CreateCandidateDto = {
      firstName: 'Juan',
      lastName: 'Pérez',
      email: 'juan@example.com',
      phone: '+34 600 123 456',
      address: 'Calle Principal 123, Madrid',
      education: [{
        institution: 'Universidad Test',
        degree: 'Ingeniería',
        fieldOfStudy: 'Informática',
        startDate: new Date('2020-01-01'),
        endDate: new Date('2024-01-01')
      }],
      workExperience: [{
        company: 'Empresa Test',
        position: 'Desarrollador',
        description: 'Desarrollo de software',
        startDate: new Date('2022-01-01'),
        endDate: new Date('2023-12-31')
      }]
    };

    it('debe validar datos correctos sin errores', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      await expect(service.validateCandidateData(validCandidateData)).resolves.not.toThrow();
    });

    it('debe lanzar error si el firstName está vacío', async () => {
      const invalidData = { ...validCandidateData, firstName: '' };
      
      await expect(service.validateCandidateData(invalidData)).rejects.toThrow(ValidationException);
    });

    it('debe lanzar error si el email es inválido', async () => {
      const invalidData = { ...validCandidateData, email: 'email-invalido' };
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      await expect(service.validateCandidateData(invalidData)).rejects.toThrow(ValidationException);
    });

    it('debe lanzar error si el email ya existe', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue({ id: 1, email: 'juan@example.com' });
      
      await expect(service.validateCandidateData(validCandidateData)).rejects.toThrow(ValidationException);
    });

    it('debe lanzar error si no hay educación', async () => {
      const invalidData = { ...validCandidateData, education: [] };
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      await expect(service.validateCandidateData(invalidData)).rejects.toThrow(ValidationException);
    });

    it('debe lanzar error si no hay experiencia', async () => {
      const invalidData = { ...validCandidateData, workExperience: [] };
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      await expect(service.validateCandidateData(invalidData)).rejects.toThrow(ValidationException);
    });

    it('debe lanzar error si la fecha de fin es anterior a la de inicio', async () => {
      const invalidData = {
        ...validCandidateData,
        education: [{
          ...validCandidateData.education[0],
          startDate: new Date('2024-01-01'),
          endDate: new Date('2020-01-01')
        }]
      };
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      
      await expect(service.validateCandidateData(invalidData)).rejects.toThrow(ValidationException);
    });
  });

  describe('processEducationData', () => {
    it('debe procesar correctamente los datos de educación', () => {
      const educationData = [{
        institution: '  Universidad Test  ',
        degree: '  Ingeniería  ',
        fieldOfStudy: '  Informática  ',
        startDate: '2020-01-01',
        endDate: '2024-01-01'
      }];

      const result = service.processEducationData(educationData);

      expect(result).toHaveLength(1);
      expect(result[0].institution).toBe('Universidad Test');
      expect(result[0].degree).toBe('Ingeniería');
      expect(result[0].fieldOfStudy).toBe('Informática');
      expect(result[0].startDate).toBeInstanceOf(Date);
      expect(result[0].endDate).toBeInstanceOf(Date);
    });

    it('debe manejar fechas opcionales', () => {
      const educationData = [{
        institution: 'Universidad Test',
        degree: 'Ingeniería',
        fieldOfStudy: 'Informática',
        startDate: '2020-01-01',
        endDate: null
      }];

      const result = service.processEducationData(educationData);

      expect(result[0].endDate).toBeUndefined();
    });
  });

  describe('processExperienceData', () => {
    it('debe procesar correctamente los datos de experiencia', () => {
      const experienceData = [{
        company: '  Empresa Test  ',
        position: '  Desarrollador  ',
        description: '  Desarrollo de software  ',
        startDate: '2022-01-01',
        endDate: '2023-12-31'
      }];

      const result = service.processExperienceData(experienceData);

      expect(result).toHaveLength(1);
      expect(result[0].company).toBe('Empresa Test');
      expect(result[0].position).toBe('Desarrollador');
      expect(result[0].description).toBe('Desarrollo de software');
      expect(result[0].startDate).toBeInstanceOf(Date);
      expect(result[0].endDate).toBeInstanceOf(Date);
    });
  });

  describe('createCandidate', () => {
    const validCandidateData: CreateCandidateDto = {
      firstName: 'Juan',
      lastName: 'Pérez',
      email: 'juan@example.com',
      phone: '+34 600 123 456',
      address: 'Calle Principal 123',
      education: [{
        institution: 'Universidad Test',
        degree: 'Ingeniería',
        fieldOfStudy: 'Informática',
        startDate: new Date('2020-01-01'),
        endDate: new Date('2024-01-01')
      }],
      workExperience: [{
        company: 'Empresa Test',
        position: 'Desarrollador',
        startDate: new Date('2022-01-01')
      }]
    };

    const mockCandidate = {
      id: 1,
      firstName: 'Juan',
      lastName: 'Pérez',
      email: 'juan@example.com',
      phone: '+34 600 123 456',
      address: 'Calle Principal 123',
      cvPath: '/uploads/cvs/cv_test.pdf',
      createdAt: new Date(),
      updatedAt: new Date(),
      education: [],
      workExperience: []
    };

    it('debe crear candidato exitosamente', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      (mockPrisma.$transaction as jest.Mock).mockImplementation(async (callback) => {
        const tx = {
          candidate: {
            create: jest.fn().mockResolvedValue(mockCandidate)
          }
        };
        return callback(tx);
      });

      const result = await service.createCandidate(validCandidateData, '/uploads/cvs/cv_test.pdf');

      expect(result).toBeDefined();
      expect(mockPrisma.$transaction).toHaveBeenCalled();
    });

    it('debe eliminar archivo si falla la transacción', async () => {
      const fs = require('fs/promises');
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);
      (mockPrisma.$transaction as jest.Mock).mockRejectedValue(new Error('Error de BD'));

      await expect(
        service.createCandidate(validCandidateData, '/uploads/cvs/cv_test.pdf')
      ).rejects.toThrow();

      expect(fs.unlink).toHaveBeenCalledWith('/uploads/cvs/cv_test.pdf');
    });
  });

  describe('getCandidateById', () => {
    it('debe retornar candidato si existe', async () => {
      const mockCandidate = {
        id: 1,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        education: [],
        workExperience: []
      };

      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(mockCandidate);

      const result = await service.getCandidateById(1);

      expect(result).toEqual(mockCandidate);
      expect(mockPrisma.candidate.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        include: {
          education: true,
          workExperience: true
        }
      });
    });

    it('debe retornar null si no existe', async () => {
      (mockPrisma.candidate.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await service.getCandidateById(999);

      expect(result).toBeNull();
    });
  });

  describe('getAllCandidates', () => {
    it('debe retornar todos los candidatos', async () => {
      const mockCandidates = [
        { id: 1, firstName: 'Juan', education: [], workExperience: [] },
        { id: 2, firstName: 'María', education: [], workExperience: [] }
      ];

      (mockPrisma.candidate.findMany as jest.Mock).mockResolvedValue(mockCandidates);

      const result = await service.getAllCandidates();

      expect(result).toEqual(mockCandidates);
      expect(mockPrisma.candidate.findMany).toHaveBeenCalledWith({
        include: {
          education: true,
          workExperience: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      });
    });
  });
});
