# CitaControl - Angular + Node.js + Express + PostgreSQL

Sistema web para registrar, consultar, editar, eliminar y dar seguimiento a pacientes y citas médicas. Esta versión incluye login con tres roles, paneles separados, validaciones reforzadas, consumo de API REST y CRUD completo.

## Roles implementados

| Rol | Usuario | Contraseña | Panel inicial | Permisos principales |
|---|---|---|---|---|
| Administrador | `admin` | `Admin123` | `/admin` | Acceso completo, reportes, historial y control general |
| Recepción | `recepcion` | `Recep123` | `/recepcion` | Registrar pacientes, buscar y editar datos de admisión |
| Médico | `medico` | `Medico123` | `/medico` | Revisar pacientes, historial y actualizar estado clínico |

## Estructura principal

```text
CitaControl/
├── backend/              # Node.js + Express + PostgreSQL
├── frontend/             # Angular + TypeScript + Bootstrap
├── docs/                 # Matriz del silabo y adaptación del enunciado
├── package.json
└── README.md
```

## Backend

Ubicación:

```bash
cd backend
```

Tecnologías:

- Node.js
- Express
- CORS
- PostgreSQL
- pg
- dotenv

Rutas REST principales:

```text
GET    /api/salud
POST   /api/auth/login
GET    /api/auth/usuarios
GET    /api/pacientes
GET    /api/pacientes/:id
POST   /api/pacientes
PUT    /api/pacientes/:id
PATCH  /api/pacientes/:id/estado
DELETE /api/pacientes/:id
GET    /api/reportes/resumen
```

Métodos HTTP usados en el CRUD:

- `GET`: listar, buscar y obtener pacientes.
- `POST`: registrar pacientes y validar login.
- `PUT`: actualizar un registro completo.
- `PATCH`: cambiar solo el estado de atención.
- `DELETE`: eliminar un registro.

Códigos HTTP aplicados:

- `200 OK` para lecturas y actualizaciones exitosas.
- `201 Created` cuando se registra un nuevo paciente.
- `204 No Content` cuando se elimina correctamente.
- `400 Bad Request` para datos inválidos.
- `401 Unauthorized` para credenciales incorrectas.
- `404 Not Found` cuando el registro no existe.
- `500 Internal Server Error` para errores controlados de servidor o PostgreSQL.

## Frontend

Ubicación:

```bash
cd frontend
```

Tecnologías y recursos Angular aplicados:

- Angular standalone components.
- Angular Router.
- Guards de autenticación y roles.
- FormsModule con `ngModel`.
- HttpClient para consumo de API REST.
- Servicios inyectables.
- Signals para estado compartido.
- Pipes para filtrado.
- Validaciones con expresiones regulares.
- Renderizado condicional con `@if` y `@for`.

Rutas frontend:

```text
/login
/dashboard
/recepcion
/formulario/nuevo
/formulario/:id
/buscar
/medico
/historial
/admin
/reportes
```

Servicios principales:

```text
frontend/src/app/services/auth.service.ts
frontend/src/app/services/patient.service.ts
```

Métodos principales de `PatientService`:

```text
listar()
obtener(id)
crear(registro)
agregar(registro)
actualizar(id, registro)
eliminar(id)
cambiarEstado(id, estado)
buscar(termino, estado)
resumen()
reportePor(campo)
exportarJson()
```

## Paneles del sistema

### Panel Recepción

Ruta:

```text
/recepcion
```

Funciones:

- Registrar paciente.
- Validar datos personales, médicos y de cita.
- Buscar pacientes.
- Editar registros de admisión.
- Ver pendientes recientes.

### Panel Médico

Ruta:

```text
/medico
```

Funciones:

- Ver pacientes pendientes, confirmados o en atención.
- Revisar alergias, antecedentes y motivo de consulta.
- Cambiar estado a `En atención`, `Atendida` o `Cancelada`.
- Acceder al historial general.

### Panel Administrador

Ruta:

```text
/admin
```

Funciones:

- Ver indicadores generales.
- Acceder a reportes.
- Ver distribución por especialidad.
- Acceder a módulos de recepción y médico.
- Control general del sistema.

## PostgreSQL

Crear la base de datos:

```sql
CREATE DATABASE citacontrol_db;
```

Luego ejecutar el archivo:

```text
backend/schema.sql
```

Configurar variables de entorno:

```bash
cd backend
cp .env.example .env
```

Editar `.env`:

```env
PORT=3000
PGHOST=localhost
PGPORT=5432
PGDATABASE=citacontrol_db
PGUSER=postgres
PGPASSWORD=tu_password
CORS_ORIGIN=http://localhost:4200
```

## Instalación

Desde la raíz del proyecto:

```bash
npm run install:all
```

O por separado:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Ejecución

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2:

```bash
cd frontend
npm start
```

URLs:

```text
Backend:  http://localhost:3000
Frontend: http://localhost:4200
```

## Validaciones implementadas

- Campos obligatorios.
- Nombre y contacto de emergencia: solo letras y espacios.
- DNI: exactamente 8 dígitos, sin letras ni símbolos.
- DNI único.
- Edad entre 1 y 120.
- Teléfono y teléfono de emergencia: exactamente 9 dígitos y deben iniciar con 9.
- Correo: obligatorio de Gmail, formato `usuario@gmail.com` y máximo 80 caracteres.
- Fecha de cita no pasada.
- Hora permitida de 07:00 a 20:00.
- Médico correspondiente a la especialidad.
- Choque de horario por médico, fecha y hora.
- Estado, prioridad, seguro y tipo de sangre válidos.
- Alergias, antecedentes y observaciones con límites de caracteres.
- Limpieza automática de caracteres no permitidos desde el formulario.
- Validaciones duplicadas en frontend, backend y base de datos.

## Estados de atención

```text
Pendiente
Confirmada
En atención
Atendida
Cancelada
```

## Pruebas rápidas de API

Puedes usar:

```text
backend/api-tests.http
```

Incluye pruebas para login, listar, crear, actualizar, cambiar estado, eliminar y reportes.

## Compilación verificada

Frontend probado con:

```bash
npm run build
```

La compilación finaliza correctamente. Angular solo puede mostrar advertencias de tamaño de bundle o Bootstrap, no errores de TypeScript.
