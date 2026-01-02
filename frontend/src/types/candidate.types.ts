// Tipos TypeScript para Candidatos - Frontend

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvPath: string;
  createdAt: string;
  updatedAt: string;
  education: Education[];
  workExperience: WorkExperience[];
}

export interface Education {
  id: number;
  candidateId: number;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WorkExperience {
  id: number;
  candidateId: number;
  company: string;
  position: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
}

// Tipos para el formulario
export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: EducationFormData[];
  workExperience: WorkExperienceFormData[];
  cvFile: File | null;
}

export interface EducationFormData {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
}

export interface WorkExperienceFormData {
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate: string;
}

// Tipo para la request de creación
export interface CreateCandidateRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: EducationFormData[];
  workExperience: WorkExperienceFormData[];
}

// Tipo para la respuesta de la API
export interface CreateCandidateResponse {
  success: boolean;
  message: string;
  data?: Candidate;
  errors?: Record<string, string>;
}

