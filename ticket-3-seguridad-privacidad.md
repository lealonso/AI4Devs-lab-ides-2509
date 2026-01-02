# Ticket 3: Asegurar Seguridad y Privacidad de los Datos del Candidato

## Tipo de Ticket
**Backend/Frontend - Seguridad y Privacidad**

## Prioridad
**Media-Alta**

## Estimación
**6-8 horas**

---

## Descripción
Implementar medidas de seguridad y privacidad para proteger los datos sensibles de los candidatos. Esto incluye validación de entrada, sanitización de datos, protección contra ataques comunes, y manejo seguro de archivos.

---

## Contexto Técnico

### Stack Tecnológico
- **Backend**: Express.js + TypeScript
- **Frontend**: React + TypeScript
- **Base de Datos**: PostgreSQL + Prisma
- **Manejo de Archivos**: Multer

### Áreas de Seguridad a Cubrir
1. Validación y sanitización de entrada
2. Protección contra inyección SQL (ya cubierto por Prisma)
3. Protección contra path traversal en archivos
4. Validación estricta de tipos de archivo
5. Protección de datos sensibles en respuestas
6. Headers de seguridad HTTP
7. Rate limiting básico (opcional)

---

## Requerimientos Funcionales

### 1. Sanitización de Datos de Entrada

**Backend**: `backend/src/utils/sanitizer.ts`

**Implementar sanitización para**:
- **Nombres y texto general**:
  - Eliminar caracteres especiales peligrosos
  - Limitar longitud según validaciones
  - Escapar caracteres HTML/JavaScript
  - Trim de espacios en blanco

- **Email**:
  - Normalizar a minúsculas
  - Validar formato estricto
  - Prevenir inyección de caracteres especiales

- **Teléfono**:
  - Eliminar caracteres no permitidos
  - Normalizar formato básico

- **Dirección**:
  - Escapar caracteres especiales
  - Limitar longitud

- **Nombres de archivo**:
  - Eliminar caracteres peligrosos (../, ~, etc.)
  - Validar que no contenga path traversal
  - Normalizar nombre de archivo

**Ejemplo de función**:
```typescript
export function sanitizeString(input: string, maxLength: number): string {
  // Eliminar caracteres peligrosos, trim, limitar longitud
}
```

### 2. Protección contra Path Traversal en Archivos

**Backend**: `backend/src/middleware/upload.ts` y `backend/src/utils/fileHandler.ts`

**Requisitos**:
- Validar que el nombre del archivo no contenga:
  - `../` (path traversal)
  - `~` (home directory)
  - Caracteres especiales del sistema
  - Rutas absolutas

- Normalizar nombres de archivo:
  - Reemplazar espacios por guiones bajos
  - Eliminar caracteres especiales
  - Generar nombres únicos seguros

- Validar ruta de destino:
  - Asegurar que el archivo se guarda en el directorio permitido
  - No permitir salir del directorio `uploads/cvs/`

**Implementación**:
```typescript
export function sanitizeFileName(fileName: string): string {
  // Eliminar path traversal, caracteres peligrosos
  // Generar nombre seguro
}

export function validateFilePath(filePath: string, allowedDir: string): boolean {
  // Validar que la ruta está dentro del directorio permitido
}
```

### 3. Validación Estricta de Tipos de Archivo

**Backend**: `backend/src/middleware/upload.ts`

**Mejoras de seguridad**:
- Validar MIME type real del archivo (no solo extensión)
- Usar librería como `file-type` para validar contenido real
- Rechazar archivos que no coincidan con su extensión
- Validar magic numbers del archivo

**Implementación**:
```typescript
import { fileTypeFromBuffer } from 'file-type';

async function validateFileType(buffer: Buffer, originalName: string): Promise<boolean> {
  const detectedType = await fileTypeFromBuffer(buffer);
  // Validar que el tipo detectado coincide con la extensión
  // Solo permitir PDF y DOCX
}
```

**Nota**: Instalar `file-type` si es necesario:
```bash
npm install file-type
```

### 4. Headers de Seguridad HTTP

**Backend**: `backend/src/middleware/security.ts`

**Implementar middleware de seguridad**:
- `helmet` para headers de seguridad (recomendado)
- O implementar headers manualmente:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `X-XSS-Protection: 1; mode=block`
  - `Strict-Transport-Security` (si se usa HTTPS)
  - `Content-Security-Policy` (básico)

**Instalación** (si se usa helmet):
```bash
npm install helmet
npm install --save-dev @types/helmet
```

**Implementación**:
```typescript
import helmet from 'helmet';

app.use(helmet());
// O configuración personalizada
```

### 5. Protección de Datos Sensibles en Respuestas

**Backend**: `backend/src/utils/responseFormatter.ts`

**Requisitos**:
- No exponer información sensible en errores:
  - No mostrar stack traces en producción
  - No mostrar detalles de base de datos
  - Mensajes de error genéricos para el usuario

- Filtrar datos en respuestas:
  - No incluir rutas internas completas de archivos
  - Usar rutas relativas o URLs públicas
  - No exponer IDs internos innecesarios

**Implementación**:
```typescript
export function formatErrorResponse(error: Error, isProduction: boolean): ErrorResponse {
  return {
    success: false,
    message: isProduction ? 'Error interno del servidor' : error.message,
    // No incluir stack en producción
  };
}
```

### 6. Validación de Tamaño de Request

**Backend**: `backend/src/index.ts`

**Requisitos**:
- Limitar tamaño del body del request
- Prevenir ataques de DoS por tamaño excesivo
- Configurar límites apropiados para multipart/form-data

**Implementación**:
```typescript
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// Multer ya tiene límite de 5MB por archivo
```

### 7. Rate Limiting Básico (Opcional pero Recomendado)

**Backend**: `backend/src/middleware/rateLimiter.ts`

**Requisitos**:
- Limitar número de requests por IP
- Prevenir abuso del endpoint de creación
- Implementar rate limiting básico

**Instalación** (si se usa express-rate-limit):
```bash
npm install express-rate-limit
npm install --save-dev @types/express-rate-limit
```

**Implementación**:
```typescript
import rateLimit from 'express-rate-limit';

const createCandidateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10 // máximo 10 requests por IP
});

router.post('/', createCandidateLimiter, upload.single('cvFile'), ...);
```

### 8. Validación de Entrada en Frontend (Refuerzo)

**Frontend**: `frontend/src/utils/validators.ts` y componentes

**Mejoras de seguridad**:
- Sanitizar inputs antes de enviar
- Validar tipos de datos antes de serializar
- Prevenir inyección de código en campos de texto
- Validar estructura de JSON antes de enviar

**Implementación**:
```typescript
export function sanitizeInput(input: string): string {
  // Eliminar caracteres peligrosos
  // Escapar HTML
  return input.trim().replace(/[<>]/g, '');
}
```

### 9. Protección de Archivos Subidos

**Backend**: `backend/src/utils/fileHandler.ts`

**Requisitos**:
- Escanear archivos en busca de malware (básico, opcional)
- Validar que los archivos no estén corruptos
- Implementar cuarentena para archivos sospechosos (opcional)
- Limitar acceso a archivos subidos (no servir directamente, usar endpoint protegido)

**Endpoint para servir archivos** (opcional):
```typescript
// GET /api/candidates/:id/cv
// Validar permisos antes de servir
router.get('/:id/cv', candidatesController.getCandidateCV);
```

### 10. Logging de Actividades de Seguridad

**Backend**: `backend/src/utils/logger.ts`

**Requisitos**:
- Registrar intentos de carga de archivos inválidos
- Registrar intentos de path traversal
- Registrar errores de validación sospechosos
- Logging básico de actividades importantes

**Implementación**:
```typescript
export function logSecurityEvent(event: string, details: any): void {
  console.warn(`[SECURITY] ${event}:`, details);
  // En producción, enviar a sistema de logging
}
```

---

## Especificaciones Técnicas

### Estructura de Archivos

```
backend/src/
├── middleware/
│   ├── security.ts          # Headers de seguridad
│   ├── rateLimiter.ts      # Rate limiting
│   └── upload.ts           # Mejoras de seguridad en upload
├── utils/
│   ├── sanitizer.ts        # Sanitización de datos
│   ├── fileHandler.ts      # Manejo seguro de archivos
│   ├── responseFormatter.ts # Formateo seguro de respuestas
│   └── logger.ts           # Logging de seguridad
```

### Dependencias Adicionales (Opcionales)

```json
{
  "dependencies": {
    "helmet": "^7.1.0",
    "express-rate-limit": "^7.1.0",
    "file-type": "^19.0.0"
  },
  "devDependencies": {
    "@types/helmet": "^4.0.0",
    "@types/express-rate-limit": "^6.0.0"
  }
}
```

---

## Criterios de Aceptación

- [ ] Los datos de entrada se sanitizan correctamente
- [ ] Se previene path traversal en nombres de archivo
- [ ] Los tipos de archivo se validan estrictamente (MIME type real)
- [ ] Los headers de seguridad HTTP están configurados
- [ ] Los errores no exponen información sensible en producción
- [ ] El tamaño de requests está limitado apropiadamente
- [ ] Rate limiting está implementado (opcional pero recomendado)
- [ ] Los archivos se validan antes de guardarse
- [ ] Se implementa logging de eventos de seguridad
- [ ] Los tests cubren los casos de seguridad:
  - [ ] Test de sanitización de entrada
  - [ ] Test de prevención de path traversal
  - [ ] Test de validación de tipos de archivo
  - [ ] Test de rate limiting (si se implementa)

---

## Tests Unitarios Requeridos

Crear `backend/src/tests/security.test.ts` con:

- Test de sanitización de strings
- Test de sanitización de nombres de archivo
- Test de prevención de path traversal
- Test de validación de tipos de archivo (MIME type real)
- Test de rate limiting (si se implementa)
- Test de headers de seguridad
- Test de formateo seguro de errores

---

## Notas de Implementación

1. **Helmet**: Es la forma más fácil de agregar headers de seguridad
2. **File Type Validation**: Validar el contenido real del archivo, no solo la extensión
3. **Rate Limiting**: Implementar desde el inicio para prevenir abusos
4. **Logging**: Mantener logs de seguridad para auditoría
5. **Environment Variables**: Usar variables de entorno para configuraciones sensibles
6. **Error Messages**: Nunca exponer detalles técnicos en producción

---

## Consideraciones Adicionales (Futuras)

- Implementar autenticación y autorización (cuando se requiera)
- Implementar encriptación de datos sensibles en reposo
- Implementar HTTPS en producción
- Implementar backup y recuperación de archivos
- Implementar políticas de retención de datos
- Implementar cumplimiento con GDPR (si aplica)

---

## Dependencias

- El Ticket 2 (Backend) debe estar completo o casi completo
- Las tareas auxiliares deben estar completadas

---

## Próximos Pasos

Una vez completado este ticket:
- El sistema tiene medidas básicas de seguridad implementadas
- Se puede proceder con testing de seguridad
- Se puede considerar implementar autenticación en el futuro

---

## Referencias

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Express Security Best Practices: https://expressjs.com/en/advanced/best-practice-security.html
- Helmet.js: https://helmetjs.github.io/
- File Type Validation: https://github.com/sindresorhus/file-type

