// DTOs y Modelos para Candidatos - Backend

export interface CreateCandidateDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: EducationInput[];
  workExperience: WorkExperienceInput[];
}

export interface EducationInput {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate?: Date;
}

export interface WorkExperienceInput {
  company: string;
  position: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
}

// DTOs para respuestas
export interface CandidateResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvPath: string;
  createdAt: Date;
  updatedAt: Date;
  education: EducationResponse[];
  workExperience: WorkExperienceResponse[];
}

export interface EducationResponse {
  id: number;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate: Date | null;
}

export interface WorkExperienceResponse {
  id: number;
  company: string;
  position: string;
  description: string | null;
  startDate: Date;
  endDate: Date | null;
}

// Tipo para respuestas de API
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

