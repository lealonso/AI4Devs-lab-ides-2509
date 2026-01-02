# Índice de Tickets y Documentación - Añadir Candidato al Sistema

## Resumen del Proyecto

Este conjunto de documentos define la implementación de la funcionalidad **"Añadir Candidato al Sistema"** para el sistema ATS (Applicant Tracking System) LTI.

## Historia de Usuario

**Como reclutador, quiero tener la capacidad de añadir candidatos al sistema ATS, para que pueda gestionar sus datos y procesos de selección de manera eficiente.**

## Stack Tecnológico

- **Backend**: Express.js + TypeScript + Prisma ORM + PostgreSQL
- **Frontend**: React 18 + TypeScript + Create React App
- **Base de Datos**: PostgreSQL (Docker)
- **Testing**: Jest
- **Arquitectura**: Patrón MVC

---

## Documentos Generados

### 1. Estructura del Proyecto
📄 **`ESTRUCTURA_PROYECTO.md`**
- Propuesta de estructura de carpetas siguiendo patrón MVC
- Organización para backend y frontend
- Flujo de datos MVC

### 2. Tareas Auxiliares
📄 **`tareas-auxiliares.md`**
- **OBJETIVO**: Preparar el proyecto antes de implementar las funcionalidades
- **CONTENIDO**: 10 tareas preparatorias que deben completarse primero
- **ORDEN**: Las tareas están numeradas en orden de ejecución recomendado

**Tareas incluidas**:
1. Crear estructura de carpetas MVC
2. Configurar middleware de Express (JSON, CORS)
3. Instalar y configurar Multer para carga de archivos
4. Actualizar schema de Prisma con modelos
5. Crear tipos TypeScript
6. Configurar variables de entorno
7. Crear utilidades de validación base
8. Configurar servicio de API base en frontend
9. Crear componente Dashboard base
10. Configurar tests unitarios base

### 3. Ticket 1: Interfaz de Usuario
📄 **`ticket-1-interfaz-usuario.md`**
- **TIPO**: Frontend - Interfaz de Usuario
- **PRIORIDAD**: Alta
- **ESTIMACIÓN**: 8-12 horas
- **DESCRIPCIÓN**: Implementar formulario completo para añadir candidatos

**Entregables principales**:
- Botón "Añadir Candidato" en Dashboard
- Formulario completo con todos los campos
- Validación en cliente
- Manejo de archivos (CV)
- Integración con API
- Tests unitarios

### 4. Ticket 2: Backend - Procesamiento
📄 **`ticket-2-backend-procesamiento.md`**
- **TIPO**: Backend - API y Lógica de Negocio
- **PRIORIDAD**: Alta
- **ESTIMACIÓN**: 10-14 horas
- **DESCRIPCIÓN**: Desarrollar backend completo para procesar y almacenar candidatos

**Entregables principales**:
- Endpoint POST /api/candidates
- Validación de datos en servidor
- Manejo de archivos (CVs)
- Lógica de negocio con transacciones
- Persistencia en base de datos
- Manejo de errores
- Tests unitarios

### 5. Ticket 3: Seguridad y Privacidad
📄 **`ticket-3-seguridad-privacidad.md`**
- **TIPO**: Backend/Frontend - Seguridad
- **PRIORIDAD**: Media-Alta
- **ESTIMACIÓN**: 6-8 horas
- **DESCRIPCIÓN**: Implementar medidas de seguridad y privacidad

**Entregables principales**:
- Sanitización de datos
- Protección contra path traversal
- Validación estricta de tipos de archivo
- Headers de seguridad HTTP
- Rate limiting
- Protección de datos sensibles
- Tests de seguridad

---

## Orden de Ejecución Recomendado

### Fase 1: Preparación (Tareas Auxiliares)
1. ✅ Completar todas las tareas en `tareas-auxiliares.md`
2. ✅ Verificar que la estructura esté lista
3. ✅ Verificar que la base de datos esté configurada

### Fase 2: Implementación Core
1. 🎯 **Ticket 2** (Backend) - Puede comenzar primero o en paralelo
2. 🎯 **Ticket 1** (Frontend) - Puede comenzar en paralelo o después del Ticket 2
3. 🎯 **Ticket 3** (Seguridad) - Debe comenzar después de que Ticket 2 esté completo

### Fase 3: Integración y Testing
1. Integrar frontend con backend
2. Testing end-to-end
3. Ajustes y correcciones

---

## Dependencias entre Tickets

```
Tareas Auxiliares
    │
    ├──→ Ticket 1 (Frontend)
    │       └──→ Requiere: Tareas Auxiliares completas
    │
    ├──→ Ticket 2 (Backend)
    │       └──→ Requiere: Tareas Auxiliares completas
    │
    └──→ Ticket 3 (Seguridad)
            └──→ Requiere: Ticket 2 completo
```

---

## Criterios de Aceptación Globales

Al finalizar todos los tickets, el sistema debe cumplir:

- ✅ Los reclutadores pueden acceder al formulario desde el Dashboard
- ✅ El formulario captura todos los datos requeridos del candidato
- ✅ Se valida la información tanto en cliente como en servidor
- ✅ Se pueden cargar CVs en formato PDF o DOCX (máx. 5MB)
- ✅ Los datos se guardan correctamente en la base de datos
- ✅ Se muestran mensajes de confirmación y error apropiados
- ✅ El sistema es seguro y protege los datos del candidato
- ✅ Los tests unitarios cubren las funcionalidades principales
- ✅ La interfaz es accesible y compatible con diferentes navegadores

---

## Notas Importantes

1. **Base de Datos**: Asegúrate de que Docker esté corriendo y PostgreSQL esté disponible antes de ejecutar migraciones de Prisma.

2. **Variables de Entorno**: Configura correctamente el archivo `.env` en el backend antes de comenzar.

3. **Testing**: Ejecuta los tests después de cada implementación para asegurar que todo funciona correctamente.

4. **Documentación**: Mantén la documentación actualizada si realizas cambios en la estructura o funcionalidad.

5. **Seguridad**: No comprometas la seguridad por velocidad. El Ticket 3 es importante aunque tenga prioridad media-alta.

---

## Contacto y Soporte

Para dudas sobre la implementación, consulta:
- La documentación de cada ticket individual
- Los comentarios en el código
- La estructura del proyecto definida en `ESTRUCTURA_PROYECTO.md`

---

## Versión

**Versión**: 1.0  
**Fecha**: Enero 2024  
**Autor**: Project Manager - Sistema ATS LTI

