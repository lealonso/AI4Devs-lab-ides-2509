// Servicio API para candidatos - Frontend
import { apiClient } from './client';
import { API_ENDPOINTS } from '../../utils/constants';
import { CreateCandidateRequest, CreateCandidateResponse, Candidate } from '../../types/candidate.types';

export const candidatesApi = {
  /**
   * Crear un nuevo candidato
   */
  async createCandidate(
    data: CreateCandidateRequest,
    cvFile: File
  ): Promise<CreateCandidateResponse> {
    const formData = new FormData();
    
    // Agregar datos del formulario
    formData.append('firstName', data.firstName);
    formData.append('lastName', data.lastName);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('address', data.address);
    formData.append('education', JSON.stringify(data.education));
    formData.append('workExperience', JSON.stringify(data.workExperience));
    
    // Agregar archivo CV
    formData.append('cvFile', cvFile);

    return apiClient.postFormData<CreateCandidateResponse>(
      API_ENDPOINTS.CANDIDATES,
      formData
    );
  },

  /**
   * Obtener un candidato por ID
   */
  async getCandidateById(id: number): Promise<Candidate> {
    const response = await apiClient.get<{ success: boolean; message: string; data: Candidate }>(
      API_ENDPOINTS.CANDIDATE_BY_ID(id)
    );
    return response.data;
  },

  /**
   * Listar todos los candidatos
   */
  async getAllCandidates(): Promise<Candidate[]> {
    const response = await apiClient.get<{ success: boolean; message: string; data: Candidate[] }>(
      API_ENDPOINTS.GET_ALL_CANDIDATES
    );
    return response.data || [];
  },
};

