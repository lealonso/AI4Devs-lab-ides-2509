# Estructura de Carpetas del Proyecto - Patrón MVC

## Backend (`backend/src/`)

```
backend/
├── src/
│   ├── index.ts                    # Punto de entrada del servidor
│   ├── config/                     # Configuraciones
│   │   └── database.ts            # Configuración de Prisma
│   ├── routes/                     # Definición de rutas (Router)
│   │   └── candidates.routes.ts   # Rutas de candidatos
│   ├── controllers/                # Controladores (Controller)
│   │   └── candidates.controller.ts
│   ├── services/                   # Lógica de negocio (Model/Service)
│   │   └── candidates.service.ts
│   ├── models/                     # Modelos de datos (si se necesitan DTOs)
│   │   └── candidate.model.ts
│   ├── middleware/                 # Middlewares personalizados
│   │   ├── errorHandler.ts
│   │   └── upload.ts              # Middleware para carga de archivos
│   ├── utils/                      # Utilidades
│   │   ├── validators.ts
│   │   └── fileHandler.ts
│   ├── uploads/                    # Directorio para archivos subidos (CVs)
│   │   └── cvs/                    # Subdirectorio para CVs
│   └── tests/                      # Tests unitarios
│       └── candidates.test.ts
├── prisma/
│   └── schema.prisma
└── dist/                           # Código compilado
```

## Frontend (`frontend/src/`)

```
frontend/
├── src/
│   ├── index.tsx                   # Punto de entrada
│   ├── App.tsx                      # Componente principal
│   ├── components/                  # Componentes reutilizables
│   │   ├── common/                 # Componentes comunes (botones, inputs, etc.)
│   │   │   ├── Button.tsx
│   │   │   └── Input.tsx
│   │   └── candidates/             # Componentes específicos de candidatos
│   │       ├── CandidateForm.tsx
│   │       └── CandidateList.tsx
│   ├── pages/                      # Páginas/Vistas (View)
│   │   ├── Dashboard.tsx
│   │   └── AddCandidate.tsx
│   ├── services/                   # Servicios API (Model/Service)
│   │   └── api/
│   │       └── candidates.api.ts
│   ├── utils/                      # Utilidades
│   │   ├── validators.ts
│   │   └── constants.ts
│   ├── types/                      # Definiciones de tipos TypeScript
│   │   └── candidate.types.ts
│   ├── hooks/                      # Custom hooks (opcional)
│   │   └── useCandidateForm.ts
│   └── tests/                      # Tests unitarios
│       └── components/
│           └── CandidateForm.test.tsx
├── public/
└── build/
```

## Flujo MVC en el Proyecto

### Backend:
- **Routes** → Define los endpoints y delega a los controllers
- **Controllers** → Recibe requests, valida datos, llama a services
- **Services** → Contiene la lógica de negocio y acceso a datos (Prisma)
- **Models** → Define estructuras de datos (DTOs, interfaces)

### Frontend:
- **Pages/Components** → Vistas (View) - Renderizan UI
- **Services/API** → Capa de comunicación con backend (Model/Service)
- **Types** → Definiciones TypeScript para tipado fuerte
- **Utils** → Funciones auxiliares y validaciones

