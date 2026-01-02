# Tareas Auxiliares - Preparación del Proyecto

## Contexto
Antes de comenzar con la implementación de la funcionalidad "Añadir Candidato al Sistema", es necesario realizar una serie de tareas preparatorias que establecerán la base técnica y estructural del proyecto.

## Stack Tecnológico Identificado
- **Backend**: Express.js + TypeScript + Prisma ORM + PostgreSQL
- **Frontend**: React 18 + TypeScript + Create React App
- **Base de Datos**: PostgreSQL (Docker)
- **Testing**: Jest
- **Arquitectura**: Patrón MVC

## Tareas a Realizar

### 1. Definir y Crear Estructura de Carpetas MVC

**Objetivo**: Establecer la estructura de directorios siguiendo el patrón MVC para mantener el código organizado y escalable.

**Acciones**:
- Crear las siguientes carpetas en `backend/src/`:
  - `config/` - Para configuraciones
  - `routes/` - Para definición de rutas
  - `controllers/` - Para controladores
  - `services/` - Para lógica de negocio
  - `models/` - Para modelos/DTOs
  - `middleware/` - Para middlewares personalizados
  - `utils/` - Para utilidades
  - `uploads/cvs/` - Para almacenar CVs (crear también `.gitkeep` para mantener la carpeta en git)

- Crear las siguientes carpetas en `frontend/src/`:
  - `components/common/` - Componentes reutilizables
  - `components/candidates/` - Componentes específicos de candidatos
  - `pages/` - Páginas/vistas
  - `services/api/` - Servicios de API
  - `utils/` - Utilidades
  - `types/` - Definiciones de tipos TypeScript
  - `hooks/` - Custom hooks (opcional)

**Criterios de Aceptación**:
- Todas las carpetas están creadas según la estructura propuesta
- La carpeta `uploads/cvs/` existe y tiene un `.gitkeep`
- La estructura sigue el patrón MVC claramente definido

---

### 2. Configurar Middleware de Express para JSON y CORS

**Objetivo**: Habilitar el procesamiento de JSON y configurar CORS para comunicación frontend-backend.

**Acciones**:
- En `backend/src/index.ts`, agregar:
  - `express.json()` middleware para parsear JSON
  - `express.urlencoded({ extended: true })` para formularios
  - Configurar CORS si es necesario (usar `cors` package si no está instalado)
  - Configurar middleware para servir archivos estáticos desde `uploads/`

**Criterios de Aceptación**:
- El backend puede recibir y procesar requests JSON
- El backend puede recibir datos de formularios multipart/form-data
- CORS está configurado correctamente para permitir requests del frontend

---

### 3. Instalar y Configurar Dependencias para Carga de Archivos

**Objetivo**: Instalar las librerías necesarias para manejar la carga de archivos (CVs).

**Acciones**:
- Instalar `multer` y `@types/multer` en el backend:
  ```bash
  cd backend
  npm install multer
  npm install --save-dev @types/multer
  ```
- Crear configuración de multer en `backend/src/middleware/upload.ts`
- Configurar límite de tamaño de archivo (5MB)
- Configurar filtros para aceptar solo PDF y DOCX

**Criterios de Aceptación**:
- `multer` está instalado y configurado
- El middleware acepta solo archivos PDF y DOCX
- El límite de tamaño está configurado a 5MB
- Los archivos se guardan en `uploads/cvs/` con nombres únicos

---

### 4. Actualizar Schema de Prisma con Modelos de Candidato

**Objetivo**: Definir la estructura de datos en la base de datos para candidatos, educación y experiencia laboral.

**Acciones**:
- Actualizar `backend/prisma/schema.prisma` con los siguientes modelos:
  - `Candidate` - Modelo principal del candidato
  - `Education` - Modelo para educación (relación con Candidate)
  - `WorkExperience` - Modelo para experiencia laboral (relación con Candidate)
- Definir todos los campos obligatorios según los requerimientos
- Configurar relaciones entre modelos
- Ejecutar migración de Prisma:
  ```bash
  cd backend
  npx prisma migrate dev --name add_candidate_models
  npx prisma generate
  ```

**Campos del modelo Candidate** (todos obligatorios):
- id (autoincrement)
- firstName (String)
- lastName (String)
- email (String, único)
- phone (String)
- address (String)
- cvPath (String) - Ruta al archivo CV
- createdAt (DateTime)
- updatedAt (DateTime)

**Campos del modelo Education**:
- id (autoincrement)
- candidateId (Int, Foreign Key)
- institution (String)
- degree (String)
- fieldOfStudy (String)
- startDate (DateTime)
- endDate (DateTime, nullable)
- createdAt (DateTime)
- updatedAt (DateTime)

**Campos del modelo WorkExperience**:
- id (autoincrement)
- candidateId (Int, Foreign Key)
- company (String)
- position (String)
- description (String, nullable)
- startDate (DateTime)
- endDate (DateTime, nullable)
- createdAt (DateTime)
- updatedAt (DateTime)

**Criterios de Aceptación**:
- Los modelos están definidos en el schema de Prisma
- Las relaciones están correctamente configuradas
- La migración se ejecutó exitosamente
- Prisma Client se regeneró correctamente

---

### 5. Crear Tipos TypeScript para Candidatos

**Objetivo**: Definir interfaces TypeScript para tipado fuerte en frontend y backend.

**Acciones**:
- Crear `frontend/src/types/candidate.types.ts` con:
  - `Candidate` interface
  - `Education` interface
  - `WorkExperience` interface
  - `CandidateFormData` interface (para el formulario)
  - `CreateCandidateRequest` interface (para API)

- Crear `backend/src/models/candidate.model.ts` con:
  - DTOs para requests/responses
  - Interfaces para validación

**Criterios de Aceptación**:
- Todos los tipos están definidos y exportados
- Los tipos coinciden entre frontend y backend
- Los tipos incluyen todos los campos necesarios

---

### 6. Configurar Variables de Entorno

**Objetivo**: Asegurar que las variables de entorno necesarias estén configuradas.

**Acciones**:
- Verificar que `backend/.env` existe y contiene:
  - `DATABASE_URL` - URL de conexión a PostgreSQL
  - `PORT` - Puerto del servidor (3010)
  - `UPLOAD_DIR` - Directorio para archivos subidos (opcional, por defecto `uploads/cvs/`)
  - `MAX_FILE_SIZE` - Tamaño máximo de archivo en bytes (5242880 para 5MB)

- Crear `.env.example` en `backend/` con las variables necesarias (sin valores sensibles)

**Criterios de Aceptación**:
- El archivo `.env` existe y tiene todas las variables necesarias
- El archivo `.env.example` existe como referencia
- Las variables se cargan correctamente usando `dotenv`

---

### 7. Crear Utilidades de Validación Base

**Objetivo**: Preparar funciones de validación reutilizables para formularios.

**Acciones**:
- Crear `frontend/src/utils/validators.ts` con funciones de validación:
  - `validateEmail(email: string): boolean`
  - `validatePhone(phone: string): boolean`
  - `validateRequired(value: any): boolean`
  - `validateFile(file: File): { valid: boolean, error?: string }`

- Crear `backend/src/utils/validators.ts` con validaciones del lado del servidor:
  - Funciones similares para validación de datos recibidos

**Criterios de Aceptación**:
- Las funciones de validación están implementadas
- Las validaciones cubren los casos básicos requeridos
- Las funciones retornan mensajes de error claros

---

### 8. Configurar Servicio de API Base en Frontend

**Objetivo**: Crear la estructura base para comunicación con el backend.

**Acciones**:
- Crear `frontend/src/services/api/client.ts` con:
  - Configuración de axios o fetch base
  - URL base del API (http://localhost:3010)
  - Manejo básico de errores
  - Interceptores si se usa axios

- Crear `frontend/src/utils/constants.ts` con:
  - Constantes de la aplicación
  - URLs de endpoints
  - Mensajes de error comunes

**Criterios de Aceptación**:
- El cliente API está configurado y listo para usar
- La URL base apunta al backend correcto
- El manejo de errores está implementado

---

### 9. Crear Componente de Dashboard Base

**Objetivo**: Preparar la página principal donde aparecerá el botón "Añadir Candidato".

**Acciones**:
- Crear `frontend/src/pages/Dashboard.tsx` como componente básico
- Agregar estructura HTML básica con espacio para el botón "Añadir Candidato"
- Configurar routing si es necesario (o usar App.tsx directamente)
- Aplicar estilos básicos con CSS

**Criterios de Aceptación**:
- El componente Dashboard existe y se renderiza correctamente
- Hay un lugar visible para el botón "Añadir Candidato"
- El componente está integrado en la aplicación principal

---

### 10. Configurar Tests Unitarios Base

**Objetivo**: Preparar la estructura de testing para los componentes y servicios.

**Acciones**:
- Verificar que Jest está configurado correctamente en ambos proyectos
- Crear archivos de test base siguiendo la estructura:
  - `backend/src/tests/candidates.test.ts` (estructura base)
  - `frontend/src/tests/components/CandidateForm.test.tsx` (estructura base)
- Configurar mocks básicos si es necesario

**Criterios de Aceptación**:
- Los tests se pueden ejecutar con `npm test`
- La estructura de testing está lista para agregar casos de prueba
- Los mocks básicos están configurados

---

## Orden de Ejecución Recomendado

1. **Tarea 1**: Crear estructura de carpetas
2. **Tarea 4**: Actualizar schema de Prisma (requiere BD)
3. **Tarea 5**: Crear tipos TypeScript
4. **Tarea 2**: Configurar middleware de Express
5. **Tarea 3**: Instalar y configurar multer
6. **Tarea 6**: Configurar variables de entorno
7. **Tarea 7**: Crear utilidades de validación
8. **Tarea 8**: Configurar servicio de API base
9. **Tarea 9**: Crear componente Dashboard base
10. **Tarea 10**: Configurar tests base

---

## Notas Importantes

- Asegúrate de que Docker esté corriendo y PostgreSQL esté disponible antes de ejecutar las migraciones de Prisma
- Verifica que todas las dependencias estén instaladas antes de comenzar
- Mantén la consistencia en los nombres de archivos y carpetas
- Documenta cualquier decisión técnica que se tome durante estas tareas

---

## Verificación Final

Antes de comenzar con los tickets técnicos, verifica que:
- ✅ Todas las carpetas están creadas
- ✅ Prisma está configurado y las migraciones están aplicadas
- ✅ Los tipos TypeScript están definidos
- ✅ El middleware de Express está configurado
- ✅ Multer está instalado y configurado
- ✅ El cliente API del frontend está listo
- ✅ El Dashboard base está creado
- ✅ Las utilidades de validación están implementadas

