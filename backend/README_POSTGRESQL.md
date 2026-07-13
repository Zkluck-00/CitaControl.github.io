# Backend CitaControl con PostgreSQL

Backend separado del frontend, organizado con rutas, controladores, modelos, configuración y utilidades.

## Estructura

```text
backend/
├── server.js
├── schema.sql
├── .env.example
├── package.json
└── src/
    ├── app.js
    ├── config/db.js
    ├── controllers/
    │   ├── pacienteController.js
    │   └── reporteController.js
    ├── data/catalogos.js
    ├── middleware/errorHandler.js
    ├── models/pacienteModel.js
    ├── routes/
    │   ├── paciente.routes.js
    │   └── reporte.routes.js
    └── utils/validaciones.js
```

## Instalación

```bash
npm install
```

## Variables de entorno

```bash
cp .env.example .env
```

Ejemplo:

```env
PORT=3000
PGHOST=localhost
PGPORT=5432
PGDATABASE=citacontrol_db
PGUSER=postgres
PGPASSWORD=postgres
CORS_ORIGIN=http://localhost:4200
```

## Base de datos

Crear la base de datos en PostgreSQL:

```sql
CREATE DATABASE citacontrol_db;
```

Luego ejecutar:

```text
schema.sql
```

Tabla principal usada por el backend:

```text
pacientes
```

## Ejecución

```bash
npm run dev
```

## Endpoints

```text
GET    /api/salud
GET    /api/pacientes
GET    /api/pacientes/:id
POST   /api/pacientes
PUT    /api/pacientes/:id
PATCH  /api/pacientes/:id/estado
DELETE /api/pacientes/:id
GET    /api/reportes/resumen
```

## Validaciones backend

- Fecha no pasada.
- Hora no pasada si la cita es para hoy.
- Horario entre 07:00 y 20:00.
- DNI único.
- Choque de horario por médico.
- Email, teléfonos y DNI con expresiones regulares.
- Manejo centralizado de errores de PostgreSQL.
