# Adaptacion del enunciado de examen a CitaControl Angular

El proyecto mantiene el dominio de registro de pacientes y citas medicas, pero adopta la arquitectura solicitada en el enunciado: dos carpetas principales, backend con Node.js + Express y frontend que consume una API REST. La diferencia es que el frontend esta implementado completamente en Angular.

## Estructura solicitada

```text
CitaControl_Sep_Backend_Frontend/
├── backend/
│   ├── server.js
│   ├── schema.sql
│   └── src/
│       ├── app.js
│       ├── config/db.js
│       ├── controllers/
│       ├── data/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
├── frontend/
│   └── src/app/
│       ├── components/
│       ├── models/
│       ├── pipes/
│       ├── services/
│       └── app.routes.ts
└── docs/
```

## Aplicacion del enunciado en Angular

| Requisito del enunciado | Aplicacion en CitaControl Angular |
|---|---|
| `backend/` separado | Carpeta `backend/` con Node.js, Express, CORS y PostgreSQL. |
| `frontend/` separado | Carpeta `frontend/` con Angular, TypeScript, Bootstrap, componentes y rutas. |
| API REST en puerto 3000 | `http://localhost:3000/api/pacientes`. |
| Frontend consume API | `PatientService` usa `HttpClient` para GET, POST, PUT, PATCH y DELETE. |
| Endpoints CRUD | `GET /api/pacientes`, `GET /api/pacientes/:id`, `POST /api/pacientes`, `PUT /api/pacientes/:id`, `DELETE /api/pacientes/:id`. |
| Ruta de lista | `/lista`, redirigida al historial/listado de pacientes. |
| Ruta de formulario | `/formulario/nuevo` para crear y `/formulario/:id` para editar. |
| Formulario controlado | `patient-form.component.ts` usa `FormsModule` y `ngModel`. |
| Validaciones manuales | Validacion de DNI, correo, telefono, fecha, hora, medico, edad, campos obligatorios y choques de horario. |
| Codigos HTTP | 200 en lecturas, 201 en creacion, 204 en eliminacion, 400 en datos invalidos y 404 si no existe. |
| Datos persistentes | PostgreSQL mediante `pg`; no se depende de almacenamiento del navegador para guardar registros. |

## Rutas backend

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

## Rutas frontend Angular

```text
/login
/dashboard
/lista
/formulario/nuevo
/formulario/:id
/buscar
/reportes
```

## Validaciones principales

- No permite citas con fecha pasada.
- No permite hora pasada si la cita es hoy.
- No permite horas fuera de 07:00 a 20:00.
- No permite DNI duplicado.
- No permite dos citas para el mismo medico, fecha y hora.
- Verifica que el medico pertenezca a la especialidad.
- Valida nombre, DNI, edad, correo, telefono, seguro, tipo de sangre, prioridad y estado.
- Maneja errores con try-catch en el frontend y middleware centralizado en el backend.

## Equivalencia aplicada dentro de Angular

| Necesidad funcional | Implementacion Angular |
|---|---|
| Ruteo del frontend | Angular Router. |
| Estado compartido | Servicio inyectable `PatientService`. |
| Consumo HTTP | `HttpClient`. |
| Formulario con estado | `ngModel` y propiedades del componente. |
| Componentes | Componentes Angular standalone. |
| Puerto del frontend | Angular CLI en `http://localhost:4200`. |
