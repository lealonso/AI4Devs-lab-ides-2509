# Ticket 1: Implementar Interfaz de Usuario para el Formulario de Añadir Candidato

## Tipo de Ticket
**Frontend - Interfaz de Usuario**

## Prioridad
**Alta**

## Estimación
**8-12 horas**

---

## Descripción
Implementar la interfaz de usuario completa para el formulario que permite a los reclutadores añadir nuevos candidatos al sistema ATS. El formulario debe ser intuitivo, accesible y validar los datos del lado del cliente antes de enviarlos al backend.

---

## Contexto Técnico

### Stack Tecnológico
- **Frontend**: React 18 + TypeScript
- **Estilos**: CSS/HTML nativo (sin librerías de UI)
- **Arquitectura**: Patrón MVC
- **Testing**: Jest + React Testing Library

### Estructura de Carpetas
- Componentes: `frontend/src/components/candidates/`
- Páginas: `frontend/src/pages/`
- Tipos: `frontend/src/types/candidate.types.ts`
- Servicios API: `frontend/src/services/api/`
- Utilidades: `frontend/src/utils/validators.ts`

---

## Requerimientos Funcionales

### 1. Botón de Acceso al Formulario
- **Ubicación**: Dashboard principal (`frontend/src/pages/Dashboard.tsx`)
- **Requisitos**:
  - Botón o enlace claramente visible
  - Texto: "Añadir Candidato" o "Nuevo Candidato"
  - Debe ser accesible y destacado visualmente
  - Al hacer clic, debe navegar o mostrar el formulario

### 2. Formulario de Ingreso de Datos
- **Componente**: `frontend/src/components/candidates/CandidateForm.tsx`
- **Campos Obligatorios** (todos requeridos):
  
  **Datos Personales**:
  - Nombre (firstName) - Text input
  - Apellido (lastName) - Text input
  - Correo electrónico (email) - Email input
  - Teléfono (phone) - Tel input
  - Dirección (address) - Textarea

  **Educación** (mínimo 1 registro):
  - Institución (institution) - Text input
  - Título/Grado (degree) - Text input
  - Campo de estudio (fieldOfStudy) - Text input
  - Fecha de inicio (startDate) - Date input
  - Fecha de fin (endDate) - Date input (opcional, puede estar en curso)
  - Botón "Añadir Educación" para agregar múltiples registros
  - Botón "Eliminar" para cada registro de educación

  **Experiencia Laboral** (mínimo 1 registro):
  - Empresa (company) - Text input
  - Posición/Cargo (position) - Text input
  - Descripción (description) - Textarea (opcional)
  - Fecha de inicio (startDate) - Date input
  - Fecha de fin (endDate) - Date input (opcional, puede estar en curso)
  - Botón "Añadir Experiencia" para agregar múltiples registros
  - Botón "Eliminar" para cada registro de experiencia

  **Documentos**:
  - Carga de CV (cvFile) - File input
  - Formatos aceptados: PDF, DOCX
  - Tamaño máximo: 5MB
  - Mostrar nombre del archivo seleccionado
  - Mostrar mensaje de error si el archivo excede el tamaño o formato

### 3. Validación de Datos en Cliente
- **Implementar en**: `frontend/src/utils/validators.ts` y dentro del componente
- **Validaciones Requeridas**:
  - **Email**: Formato válido (regex)
  - **Teléfono**: Formato básico (números, guiones, espacios permitidos)
  - **Campos obligatorios**: No pueden estar vacíos
  - **Educación**: Mínimo 1 registro de educación
  - **Experiencia**: Mínimo 1 registro de experiencia
  - **Archivo CV**: 
    - Formato: PDF o DOCX
    - Tamaño máximo: 5MB
    - Debe estar presente
  - **Fechas**: 
    - Fecha de fin debe ser posterior a fecha de inicio (si ambas están presentes)
    - Validar formato de fecha

- **Comportamiento**:
  - Validación en tiempo real (onBlur) o al enviar (onSubmit)
  - Mostrar mensajes de error debajo de cada campo inválido
  - Deshabilitar botón de envío si hay errores
  - Resaltar campos con errores visualmente

### 4. Manejo de Estados del Formulario
- Usar `useState` o `useReducer` para manejar:
  - Valores de los campos
  - Errores de validación
  - Estado de carga (loading)
  - Estado de éxito/error después del envío
  - Lista dinámica de educación y experiencia

### 5. Integración con API
- **Servicio**: `frontend/src/services/api/candidates.api.ts`
- Crear función `createCandidate(data: CandidateFormData, file: File): Promise<Candidate>`
- Usar FormData para enviar datos y archivo
- Manejar errores de red y mostrar mensajes apropiados

### 6. Confirmación de Éxito
- Después de enviar exitosamente:
  - Mostrar mensaje de confirmación: "Candidato añadido exitosamente"
  - Opción de redirigir al dashboard o limpiar el formulario para añadir otro
  - Mostrar un indicador visual de éxito (puede ser un modal, banner o mensaje)

### 7. Manejo de Errores
- Mostrar mensajes de error claros para:
  - Errores de validación (campos inválidos)
  - Errores de red (fallo de conexión)
  - Errores del servidor (respuestas 4xx, 5xx)
  - Errores de carga de archivo (tamaño, formato)

### 8. Accesibilidad y Compatibilidad
- **Accesibilidad**:
  - Etiquetas (`<label>`) para todos los inputs
  - Atributos `aria-required` para campos obligatorios
  - Atributos `aria-invalid` y `aria-describedby` para campos con errores
  - Navegación por teclado funcional
  - Contraste de colores adecuado

- **Compatibilidad**:
  - Funcionar en Chrome, Firefox, Safari (últimas versiones)
  - Responsive design básico (adaptable a tablets)
  - No requiere características modernas no soportadas

---

## Especificaciones Técnicas

### Estructura del Componente

```typescript
// frontend/src/components/candidates/CandidateForm.tsx
interface CandidateFormProps {
  onSubmit?: (candidate: CandidateFormData) => void;
  onCancel?: () => void;
}

// Estados a manejar:
- formData: CandidateFormData
- errors: Record<string, string>
- loading: boolean
- submitSuccess: boolean
- educationList: Education[]
- experienceList: WorkExperience[]
```

### Tipos TypeScript

Usar los tipos definidos en `frontend/src/types/candidate.types.ts`:
- `CandidateFormData`
- `Education`
- `WorkExperience`
- `CreateCandidateRequest`

### Estilos CSS

- Crear `frontend/src/components/candidates/CandidateForm.css`
- Estilos modernos y limpios
- Estados visuales para:
  - Campos con errores (borde rojo)
  - Campos enfocados
  - Botones deshabilitados
  - Mensajes de error (texto rojo, pequeño)
  - Mensajes de éxito (texto verde)

### Funcionalidad de Listas Dinámicas

- Implementar funciones para:
  - `addEducation()` - Agregar nuevo campo de educación
  - `removeEducation(index)` - Eliminar campo de educación
  - `addExperience()` - Agregar nuevo campo de experiencia
  - `removeExperience(index)` - Eliminar campo de experiencia
  - Validar que siempre haya al menos 1 en cada lista

---

## Criterios de Aceptación

- [ ] El botón "Añadir Candidato" es visible en el Dashboard
- [ ] Al hacer clic, se muestra el formulario completo
- [ ] Todos los campos obligatorios están presentes y funcionan
- [ ] Se pueden agregar múltiples registros de educación
- [ ] Se pueden agregar múltiples registros de experiencia
- [ ] Se puede seleccionar y validar un archivo CV (PDF/DOCX, max 5MB)
- [ ] Las validaciones funcionan correctamente:
  - [ ] Email con formato válido
  - [ ] Teléfono con formato básico
  - [ ] Campos obligatorios no vacíos
  - [ ] Mínimo 1 educación y 1 experiencia
  - [ ] Archivo CV válido
- [ ] Los mensajes de error son claros y aparecen en el lugar correcto
- [ ] El formulario se envía correctamente al backend
- [ ] Se muestra mensaje de confirmación al añadir exitosamente
- [ ] Se manejan errores de red y servidor apropiadamente
- [ ] El formulario es accesible (labels, aria-attributes)
- [ ] El formulario es responsive y funciona en diferentes navegadores
- [ ] Los tests unitarios cubren las validaciones principales

---

## Tests Unitarios Requeridos

Crear `frontend/src/tests/components/CandidateForm.test.tsx` con:

- Test de renderizado del formulario
- Test de validación de email
- Test de validación de teléfono
- Test de validación de campos obligatorios
- Test de validación de archivo CV
- Test de agregar/eliminar educación
- Test de agregar/eliminar experiencia
- Test de envío exitoso del formulario
- Test de manejo de errores

---

## Notas de Implementación

1. **Manejo de Archivos**: Usar `FormData` para enviar el archivo junto con los datos JSON
2. **Validación de Fechas**: Considerar usar una librería de fechas o validación manual
3. **UX**: Considerar mostrar un spinner durante el envío
4. **Feedback Visual**: Usar colores y estados visuales para mejorar la experiencia
5. **Prevención de Envíos Múltiples**: Deshabilitar el botón durante el envío

---

## Dependencias

- Los tipos TypeScript deben estar definidos (Tarea Auxiliar 5)
- El servicio API debe estar configurado (Tarea Auxiliar 8)
- Las utilidades de validación deben estar implementadas (Tarea Auxiliar 7)

---

## Próximos Pasos

Una vez completado este ticket:
- El Ticket 2 (Backend) puede comenzar en paralelo o después
- El Ticket 3 (Seguridad) debe esperar a que el Ticket 2 esté completo

---

## Referencias

- Estructura de carpetas: `ESTRUCTURA_PROYECTO.md`
- Tipos TypeScript: `frontend/src/types/candidate.types.ts`
- Servicio API: `frontend/src/services/api/candidates.api.ts`

