// Constantes de la aplicación - Frontend

export const API_ENDPOINTS = {
  CANDIDATES: '/api/candidates',
  CANDIDATE_BY_ID: (id: number) => `/api/candidates/${id}`,
  GET_ALL_CANDIDATES: '/api/candidates',
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión con el servidor. Por favor, intenta de nuevo.',
  VALIDATION_ERROR: 'Por favor, corrige los errores en el formulario.',
  FILE_TOO_LARGE: 'El archivo excede el tamaño máximo de 5MB.',
  INVALID_FILE_TYPE: 'Solo se permiten archivos PDF o DOCX.',
  REQUIRED_FIELD: 'Este campo es obligatorio.',
  INVALID_EMAIL: 'Por favor, ingresa un correo electrónico válido.',
  INVALID_PHONE: 'Por favor, ingresa un teléfono válido.',
  UNKNOWN_ERROR: 'Ha ocurrido un error inesperado.',
} as const;

export const SUCCESS_MESSAGES = {
  CANDIDATE_CREATED: 'Candidato añadido exitosamente al sistema.',
} as const;

export const FILE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB en bytes
  ALLOWED_TYPES: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ALLOWED_EXTENSIONS: ['.pdf', '.docx'],
} as const;

