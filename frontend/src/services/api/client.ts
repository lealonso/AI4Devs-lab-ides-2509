// Cliente API base - Frontend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        let errorMessage = `Error ${response.status}: ${response.statusText}`;
        
        try {
          const errorData = await response.json();
          // Si el backend retorna un formato con message o errors
          if (errorData.message) {
            errorMessage = errorData.message;
          } else if (errorData.errors) {
            // Si hay múltiples errores, tomar el primero
            const firstError = Object.values(errorData.errors)[0];
            errorMessage = typeof firstError === 'string' ? firstError : errorMessage;
          }
        } catch {
          // Si no se puede parsear JSON, usar el mensaje por defecto
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        // Si el error ya tiene un mensaje descriptivo, usarlo directamente
        if (error.message.includes('Error de red:') || error.message.includes('Error')) {
          throw error;
        }
        throw new Error(`Error de red: ${error.message}`);
      }
      throw new Error('Error desconocido en la petición');
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async postFormData<T>(endpoint: string, formData: FormData): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({
          message: `Error ${response.status}: ${response.statusText}`,
        }));
        throw new Error(errorData.message || 'Error en la petición');
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Error de red: ${error.message}`);
      }
      throw new Error('Error desconocido en la petición');
    }
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

