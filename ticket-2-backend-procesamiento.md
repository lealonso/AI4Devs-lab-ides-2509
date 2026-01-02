# Ticket 2: Desarrollar Backend para Procesar Información del Candidato

## Tipo de Ticket
**Backend - API y Lógica de Negocio**

## Prioridad
**Alta**

## Estimación
**10-14 horas**

---

## Descripción
Desarrollar el backend completo para procesar, validar y almacenar la información de candidatos en la base de datos. Esto incluye la creación de endpoints REST, validación de datos, manejo de archivos (CVs), y persistencia en PostgreSQL usando Prisma ORM.

---

## Contexto Técnico

### Stack Tecnológico
- **Backend**: Express.js + TypeScript
- **ORM**: Prisma 5.13.0
- **Base de Datos**: PostgreSQL
- **Manejo de Archivos**: Multer
- **Arquitectura**: Patrón MVC
- **Testing**: Jest + Supertest

### Estructura de Carpetas
- Rutas: `backend/src/routes/candidates.routes.ts`
- Controladores: `backend/src/controllers/candidates.controller.ts`
- Servicios: `backend/src/services/candidates.service.ts`
- Modelos: `backend/src/models/candidate.model.ts`
- Middleware: `backend/src/middleware/upload.ts`
- Utilidades: `backend/src/utils/validators.ts`
- Uploads: `backend/src/uploads/cvs/`

---

## Requerimientos Funcionales

### 1. Endpoint POST /api/candidates

**Ruta**: `POST /api/candidates`

**Descripción**: Endpoint principal para crear un nuevo candidato en el sistema.

**Request**:
- Content-Type: `multipart/form-data`
- Body:
  - `firstName` (string, requerido)
  - `lastName` (string, requerido)
  - `email` (string, requerido, único)
  - `phone` (string, requerido)
  - `address` (string, requerido)
  - `cvFile` (file, requerido, PDF o DOCX, max 5MB)
  - `education` (JSON string, array, mínimo 1 elemento)
  - `workExperience` (JSON string, array, mínimo 1 elemento)

**Response Exitoso (201 Created)**:
```json
{
  "success": true,
  "message": "Candidato añadido exitosamente",
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan.perez@example.com",
    "phone": "+34 600 123 456",
    "address": "Calle Principal 123, Madrid",
    "cvPath": "/uploads/cvs/cv_1234567890.pdf",
    "education": [...],
    "workExperience": [...],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Response Error (400 Bad Request)**:
```json
{
  "success": false,
  "message": "Error de validación",
  "errors": {
    "email": "El correo electrónico ya existe",
    "cvFile": "El archivo excede el tamaño máximo de 5MB"
  }
}
```

**Response Error (500 Internal Server Error)**:
```json
{
  "success": false,
  "message": "Error interno del servidor",
  "error": "Mensaje de error técnico"
}
```

### 2. Validación de Datos en Servidor

**Implementar en**: `backend/src/utils/validators.ts` y en el controlador

**Validaciones Requeridas**:

- **firstName**:
  - No vacío
  - Longitud mínima: 2 caracteres
  - Longitud máxima: 100 caracteres
  - Solo letras, espacios y guiones

- **lastName**:
  - No vacío
  - Longitud mínima: 2 caracteres
  - Longitud máxima: 100 caracteres
  - Solo letras, espacios y guiones

- **email**:
  - No vacío
  - Formato válido de email (regex)
  - Debe ser único en la base de datos
  - Longitud máxima: 255 caracteres

- **phone**:
  - No vacío
  - Formato básico válido (números, espacios, guiones, paréntesis, +)
  - Longitud mínima: 8 caracteres
  - Longitud máxima: 20 caracteres

- **address**:
  - No vacío
  - Longitud mínima: 10 caracteres
  - Longitud máxima: 500 caracteres

- **cvFile**:
  - Debe estar presente
  - Formato: PDF o DOCX (validar extensión y MIME type)
  - Tamaño máximo: 5MB (5242880 bytes)
  - Nombre de archivo válido (sin caracteres especiales peligrosos)

- **education** (array):
  - Mínimo 1 elemento
  - Cada elemento debe tener:
    - `institution` (string, requerido, max 200 caracteres)
    - `degree` (string, requerido, max 200 caracteres)
    - `fieldOfStudy` (string, requerido, max 200 caracteres)
    - `startDate` (date, requerido, formato ISO)
    - `endDate` (date, opcional, formato ISO, debe ser >= startDate)

- **workExperience** (array):
  - Mínimo 1 elemento
  - Cada elemento debe tener:
    - `company` (string, requerido, max 200 caracteres)
    - `position` (string, requerido, max 200 caracteres)
    - `description` (string, opcional, max 2000 caracteres)
    - `startDate` (date, requerido, formato ISO)
    - `endDate` (date, opcional, formato ISO, debe ser >= startDate)

### 3. Manejo de Archivos (CVs)

**Middleware**: `backend/src/middleware/upload.ts`

**Requisitos**:
- Configurar Multer para:
  - Directorio de destino: `uploads/cvs/`
  - Límite de tamaño: 5MB
  - Filtro de tipos: solo PDF y DOCX
  - Generar nombres únicos para archivos (timestamp + random + extensión)
  - Validar MIME types: `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`

**Funcionalidad**:
- Guardar archivo con nombre único (ej: `cv_1705312345678_abc123.pdf`)
- Retornar ruta relativa del archivo guardado
- Manejar errores de escritura de archivo
- Limpiar archivos si falla la creación del candidato (rollback)

### 4. Lógica de Negocio

**Servicio**: `backend/src/services/candidates.service.ts`

**Funciones a implementar**:

```typescript
// Crear candidato con todas sus relaciones
async createCandidate(data: CreateCandidateDto, cvPath: string): Promise<Candidate>

// Validar unicidad de email
async isEmailUnique(email: string): Promise<boolean>

// Procesar y validar datos de educación
processEducationData(educationData: any[]): EducationInput[]

// Procesar y validar datos de experiencia
processExperienceData(experienceData: any[]): WorkExperienceInput[]
```

**Transacciones**:
- Usar transacciones de Prisma para asegurar atomicidad
- Si falla cualquier parte (candidato, educación, experiencia), hacer rollback completo
- Si falla después de guardar el archivo, eliminar el archivo

### 5. Estructura de Datos en Base de Datos

**Modelos Prisma** (ya definidos en tareas auxiliares):
- `Candidate` - Datos principales
- `Education` - Relación 1:N con Candidate
- `WorkExperience` - Relación 1:N con Candidate

**Operaciones**:
- Crear registro en `Candidate`
- Crear registros en `Education` (múltiples)
- Crear registros en `WorkExperience` (múltiples)
- Todo en una transacción

### 6. Manejo de Errores

**Tipos de Errores a Manejar**:

- **Errores de Validación (400)**:
  - Campos faltantes
  - Formatos inválidos
  - Validaciones de negocio (email duplicado, fechas inválidas)

- **Errores de Archivo (400)**:
  - Archivo no proporcionado
  - Formato no permitido
  - Tamaño excedido
  - Error al guardar archivo

- **Errores de Base de Datos (500)**:
  - Error de conexión
  - Error de transacción
  - Constraint violations

- **Errores Generales (500)**:
  - Errores inesperados
  - Errores de sistema

**Middleware de Errores**: `backend/src/middleware/errorHandler.ts`
- Capturar todos los errores
- Formatear respuestas de error consistentes
- Logging de errores (console.error por ahora)

### 7. Endpoints Adicionales (Opcional pero Recomendado)

**GET /api/candidates/:id** - Obtener candidato por ID
- Útil para verificar que se creó correctamente
- Retornar datos completos con relaciones

**GET /api/candidates** - Listar candidatos (paginación opcional)
- Para verificar la funcionalidad

---

## Especificaciones Técnicas

### Estructura del Controlador

```typescript
// backend/src/controllers/candidates.controller.ts
export class CandidatesController {
  async createCandidate(req: Request, res: Response, next: NextFunction): Promise<void>
}
```

### Estructura del Servicio

```typescript
// backend/src/services/candidates.service.ts
export class CandidatesService {
  async createCandidate(data: CreateCandidateDto, cvPath: string): Promise<Candidate>
  private async validateCandidateData(data: CreateCandidateDto): Promise<void>
  private async saveCandidateWithRelations(data: CreateCandidateDto, cvPath: string): Promise<Candidate>
}
```

### DTOs (Data Transfer Objects)

```typescript
// backend/src/models/candidate.model.ts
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
```

### Configuración de Rutas

```typescript
// backend/src/routes/candidates.routes.ts
router.post('/', upload.single('cvFile'), candidatesController.createCandidate);
```

### Middleware de Upload

```typescript
// backend/src/middleware/upload.ts
const storage = multer.diskStorage({...});
const fileFilter = (req, file, cb) => {...};
export const upload = multer({ storage, limits: { fileSize: 5242880 }, fileFilter });
```

---

## Criterios de Aceptación

- [ ] El endpoint POST /api/candidates está implementado y funcional
- [ ] Todas las validaciones de datos funcionan correctamente:
  - [ ] Validación de campos obligatorios
  - [ ] Validación de formato de email
  - [ ] Validación de unicidad de email
  - [ ] Validación de formato de teléfono
  - [ ] Validación de archivo CV (formato y tamaño)
  - [ ] Validación de educación (mínimo 1, fechas válidas)
  - [ ] Validación de experiencia (mínimo 1, fechas válidas)
- [ ] Los archivos CV se guardan correctamente en `uploads/cvs/`
- [ ] Los archivos tienen nombres únicos
- [ ] El candidato se crea en la base de datos con todas sus relaciones
- [ ] Se usa transacciones para asegurar atomicidad
- [ ] Los errores se manejan apropiadamente y retornan respuestas claras
- [ ] El middleware de errores funciona correctamente
- [ ] Los tests unitarios cubren los casos principales:
  - [ ] Creación exitosa de candidato
  - [ ] Validaciones de campos
  - [ ] Manejo de archivos
  - [ ] Manejo de errores
- [ ] La documentación del endpoint está actualizada (si se usa Swagger)

---

## Tests Unitarios Requeridos

Crear `backend/src/tests/candidates.test.ts` con:

- Test de creación exitosa de candidato
- Test de validación de email duplicado
- Test de validación de campos obligatorios
- Test de validación de formato de email
- Test de validación de archivo CV (formato y tamaño)
- Test de validación de educación (mínimo 1)
- Test de validación de experiencia (mínimo 1)
- Test de validación de fechas (endDate >= startDate)
- Test de manejo de errores de base de datos
- Test de rollback en caso de error
- Test de eliminación de archivo en caso de error

---

## Notas de Implementación

1. **Transacciones**: Usar `prisma.$transaction()` para operaciones atómicas
2. **Nombres de Archivo**: Generar nombres únicos para evitar colisiones
3. **Validación de MIME Types**: No confiar solo en la extensión, validar MIME type
4. **Sanitización**: Sanitizar nombres de archivo para evitar path traversal
5. **Logging**: Implementar logging básico para debugging
6. **Performance**: Considerar validaciones tempranas antes de guardar archivos

---

## Dependencias

- Las tareas auxiliares deben estar completadas:
  - Estructura de carpetas creada
  - Schema de Prisma actualizado y migrado
  - Multer instalado y configurado
  - Middleware de Express configurado
  - Tipos TypeScript definidos

---

## Próximos Pasos

Una vez completado este ticket:
- El Ticket 1 (Frontend) puede integrarse completamente
- El Ticket 3 (Seguridad) puede comenzar

---

## Referencias

- Estructura de carpetas: `ESTRUCTURA_PROYECTO.md`
- Schema Prisma: `backend/prisma/schema.prisma`
- Documentación Prisma: https://www.prisma.io/docs
- Documentación Multer: https://github.com/expressjs/multer

