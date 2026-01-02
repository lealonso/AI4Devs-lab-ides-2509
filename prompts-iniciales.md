Herramienta Cursor:

Prompt Inicial:
Actua como un Proyect Manager experto en sistemas ATS.

A continuacion te comparto una historia de usuario para definir 3 tickets de trabajo asociados a las tareas tecnicas de la historia de usuario.

Añadir Candidato al Sistema
Como reclutador,
Quiero tener la capacidad de añadir candidatos al sistema ATS,
Para que pueda gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación:

Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.
Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.
Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos. Por ejemplo, el correo electrónico debe tener un formato válido y los campos obligatorios no deben estar vacíos.
Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.
Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente al sistema.
Errores y manejo de excepciones: En caso de error (por ejemplo, fallo en la conexión con el servidor), el sistema debe mostrar un mensaje adecuado al usuario para informarle del problema.
Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.
Notas:

La interfaz debe ser intuitiva y fácil de usar para minimizar el tiempo de entrenamiento necesario para los nuevos reclutadores.
Considerar la posibilidad de integrar funcionalidades de autocompletado para los campos de educación y experiencia laboral, basados en datos preexistentes en el sistema.
Tareas Técnicas:

Implementar la interfaz de usuario para el formulario de añadir candidato.
Desarrollar el backend necesario para procesar la información ingresada en el formulario.
Asegurar la seguridad y privacidad de los datos del candidato.

-Analiza el stack tecnologico del proyecto para que las soluciones esten orientadas a esas tecnologias
-Genera un fichero MD con cada una de las tareas tecnicas. El fichero MD de cada tarea debe tener formato de prompt para el desarrollo siguiente.
-Genera tambien un fichero MD en formato de prompt con las tareas auxiliares necesarias antes de comenzar a implementar las tareas tecnicas.

Hazme todas las preguntas necesarias antes de comenzar


#Respuesta:
Analizando el stack tecnológico del proyecto para entender la arquitectura y tecnologías antes de definir los tickets y generar los prompts.
Revisando la estructura del proyecto para entender mejor la arquitectura:
Antes de generar los tickets y prompts, necesito aclarar lo siguiente:
Preguntas sobre la implementación
Modelo de datos del candidato:
¿Cómo estructuramos educación y experiencia laboral? ¿Tablas relacionadas o campos JSON/texto?
¿Qué campos son obligatorios? (nombre, apellido, email, ¿teléfono?, ¿dirección?)
Almacenamiento de documentos:
¿Dónde guardamos los CVs? (sistema de archivos local, S3, base de datos como BLOB)
¿Límite de tamaño de archivo?
¿Necesitamos procesar/extraer texto del PDF/DOCX?
Autenticación y autorización:
¿Existe autenticación? ¿Solo reclutadores pueden añadir candidatos?
¿Necesitamos validar permisos en el backend?
Interfaz de usuario:
¿Hay una librería de UI definida? (Material-UI, Ant Design, Chakra UI, etc.) o usamos CSS/HTML nativo?
¿Dónde debe aparecer el botón "Añadir candidato"? ¿En el dashboard principal?
Validaciones específicas:
¿Validaciones de teléfono (formato, longitud)?
¿Validaciones de dirección?
¿Validaciones de educación/experiencia (fechas, campos requeridos)?
Estructura del proyecto:
¿Seguimos alguna convención de carpetas? (por ejemplo: backend/src/routes/, backend/src/controllers/, backend/src/services/)
¿Usamos algún patrón específico? (MVC, servicios, etc.)
Testing:
¿Qué nivel de cobertura de tests se espera? ¿Unitarios, integración, E2E?
Con estas respuestas, generaré los 3 tickets técnicos y los prompts correspondientes.

#Prompt 2:
1.
a. Seran tablas relacionadas
b. Todos los campos seran obligatorios
2.
a. Guardaremos los CVs en el sistema de archivos local
b. Tendremos un limite de 5MB de tamanno
c. No es necesario procesar o extraer texto de los PDFs o DOCXs
3.
a.Por ahora no tendremos autenticacion ni autorizacion
b. No es necesario validar permisos en el backend
4.
a.Usamos CSS/HTML nativo
b. Debe aparecer en el Dashboard principal
5.
a.Usaremos validaciones basicas de cada uno de los campos.
b. No validaremos que la direccion sea valida por ahora
c.Solamente validaremos que se introduzca algun nivel de educacion
6.
a. Proponme la convencion de carpetas
b. Usaremos MVC
7. 
a.Usaremos TEST Unitarios por el momento

#Respuesta:
Definiendo los 3 tickets técnicos y generando los prompts correspondientes. Proponiendo la estructura de carpetas MVC y luego creando los archivos.
Creando los archivos necesarios. Empezando por la propuesta de estructura de carpetas y luego los tickets.
ESTRUCTURA_PROYECTO.md(new)
+81
# Estructura de Carpetas del Proyecto - Patrón MVC## Backend (`backend/src/`)```
tareas-auxiliares.md(new)
+303
# Tareas Auxiliares - Preparación del Proyecto## ContextoAntes de comenzar con la implementación de la funcionalidad "Añadir Candidato al Sistema", es necesario realizar una serie de tareas preparatorias que establecerán la base técnica y estructural del proyecto.
Creando los 3 tickets técnicos:
ticket-1-interfaz-usuario.md(new)
+267
# Ticket 1: Implementar Interfaz de Usuario para el Formulario de Añadir Candidato## Tipo de Ticket**Frontend - Interfaz de Usuario**
ticket-2-backend-procesamiento.md(new)
+407
# Ticket 2: Desarrollar Backend para Procesar Información del Candidato## Tipo de Ticket**Backend - API y Lógica de Negocio**
ticket-3-seguridad-privacidad.md(new)
+398
# Ticket 3: Asegurar Seguridad y Privacidad de los Datos del Candidato## Tipo de Ticket**Backend/Frontend - Seguridad y Privacidad**
Creando un archivo índice que resume todos los documentos:
INDICE_TICKETS.md(new)
+176
# Índice de Tickets y Documentación - Añadir Candidato al Sistema## Resumen del ProyectoEste conjunto de documentos define la implementación de la funcionalidad **"Añadir Candidato al Sistema"** para el sistema ATS (Applicant Tracking System) LTI.
He completado la definición de los 3 tickets técnicos y la documentación asociada. Resumen:
Archivos generados
1. ESTRUCTURA_PROYECTO.md
Propuesta de estructura de carpetas siguiendo el patrón MVC para backend y frontend.
2. tareas-auxiliares.md
10 tareas preparatorias a completar antes de los tickets técnicos:
Estructura de carpetas
Configuración de middleware
Instalación de Multer
Schema de Prisma
Tipos TypeScript
Variables de entorno
Utilidades de validación
Servicio API base
Dashboard base
Configuración de tests
3. ticket-1-interfaz-usuario.md
Frontend — Formulario para añadir candidatos:
Botón en Dashboard
Formulario con validaciones
Manejo de archivos CV
Integración con API
Tests unitarios
4. ticket-2-backend-procesamiento.md
Backend — API y lógica de negocio:
Endpoint POST /api/candidates
Validaciones en servidor
Manejo de archivos
Transacciones con Prisma
Manejo de errores
Tests unitarios
5. ticket-3-seguridad-privacidad.md
Seguridad y privacidad:
Sanitización de datos
Protección contra path traversal
Validación de tipos de archivo
Headers de seguridad
Rate limiting
Protección de datos sensibles
6. INDICE_TICKETS.md
Índice con resumen, orden de ejecución y dependencias.
Características de los documentos
Formato de prompt: cada ticket incluye contexto, requerimientos, especificaciones técnicas y criterios de aceptación
Orientados al stack: Express, TypeScript, Prisma, React, PostgreSQL
Estructura MVC: organización clara de carpetas y responsabilidades
Tests incluidos: cada ticket especifica los tests unitarios necesarios
Criterios de aceptación: checklists para validar la implementación
Próximos pasos recomendados
Revisar los documentos generados
Completar las tareas auxiliares en orden
Implementar los tickets según las dependencias:
Ticket 2 (Backend) puede comenzar primero
Ticket 1 (Frontend) puede ir en paralelo o después
Ticket 3 (Seguridad) después del Ticket 2
¿Quieres que ajuste algo en los documentos o que aclare algún punto específico?


#Prompt 3
Analiza @tareas-auxiliares.md y genera un plan de ejecucion de las tareas propuestas.

Antes de comenzar explicame lo que vas a hacer

Respuesta:
Analizando tareas-auxiliares.md para generar un plan de ejecución. Plan:
Lo que voy a hacer
Analizar las 10 tareas auxiliares:
Dependencias entre tareas
Orden lógico de ejecución
Tareas que pueden ejecutarse en paralelo
Requisitos previos de cada tarea
Crear un plan de ejecución que incluya:
Orden optimizado de ejecución
Pasos concretos por tarea
Comandos específicos a ejecutar
Verificaciones después de cada tarea
Estimaciones de tiempo
Notas sobre dependencias y precauciones
Generar un documento estructurado con:
Checklist de verificación
Comandos listos para copiar/pegar
Indicadores de progreso
Troubleshooting básico
El plan será práctico y ejecutable, con comandos y verificaciones claras.
¿Procedo a generar el plan de ejecución?
