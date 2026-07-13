# Matriz de cumplimiento del silabo - CitaControl Angular

El proyecto se mantiene completamente adaptado a Angular como framework principal del frontend. Las unidades del silabo se evidencian usando JavaScript/TypeScript, Angular, Node.js, Express y PostgreSQL dentro del mismo sistema CitaControl.

## Unidad 1: JavaScript avanzado aplicado en Angular y Node.js

| Tema del silabo | Implementacion en el sistema |
|---|---|
| Tipos de datos, variables y constantes | Modelos TypeScript de pacientes, formularios, servicios, controladores y validaciones. |
| Sintaxis y estructuras de control | Condicionales para validaciones, ciclos para listar datos, filtros y reportes. |
| try-catch | Manejo de errores en el servicio Angular y en el backend Express. |
| Funciones | Metodos para guardar, editar, eliminar, buscar, listar, cambiar estado y generar reportes. |
| Eventos | Eventos Angular como submit, click, change e input en formularios y botones. |
| Salidas | Mensajes visuales en pantalla y registros controlados con console.error para depuracion. |
| Numeros y operadores matematicos | Calculo de totales, edades, conteos y resumen de citas. |
| Operadores logicos y asignacion | Validaciones compuestas para DNI, fecha, hora, medico, prioridad y estado. |
| Operadores de bits | Funcion de codigo interno de prioridad usando desplazamiento de bits para evidenciar el tema. |
| Spread | Actualizacion inmutable de arreglos y objetos en servicios y componentes. |
| Cadenas | trim, toLowerCase, toUpperCase, replace, includes, interpolacion y normalizacion de textos. |
| Expresiones regulares | Validacion de DNI, telefono y correo en frontend, backend y restricciones de base de datos. |
| Arreglos lineales y bidimensionales | Listado de pacientes, reportes y matriz de especialidades/medicos. |
| Objetos y clases | Interfaces, modelos, servicios, controladores y objetos JSON de respuesta. |
| JSON | API REST responde y recibe datos en formato JSON. |
| Colecciones y Map | Mapa de medicos por especialidad y agrupaciones para reportes. |
| Funciones flecha | Uso en filtros, map, reduce, some y transformaciones de arreglos. |

## Unidad 2: Angular, Node.js, TypeScript, servicios REST y PostgreSQL

| Tema del silabo | Implementacion en el sistema |
|---|---|
| NodeJS | Backend ejecutado con Node.js en la carpeta backend. |
| TypeScript | Frontend Angular desarrollado con TypeScript. |
| Angular | Aplicacion web principal en la carpeta frontend. |
| Creacion de proyecto | Estructura Angular separada con src/app, componentes, servicios, modelos y rutas. |
| Directivas de atributos | ngClass, ngModel y enlaces de atributos en formularios y vistas. |
| Directivas estructurales | ngIf, ngFor y control de vistas en listas, mensajes y reportes. |
| Bootstrap | Diseno visual responsivo con clases Bootstrap. |
| Navegacion | Angular Router con rutas login, dashboard, lista, formulario, busqueda y reportes. |
| Componentes | Componentes para login, layout, dashboard, formulario, busqueda, historial y reportes. |
| Pipes | Pipe para filtrar pacientes y formateo visual de datos. |
| Formularios | Registro y edicion de pacientes con FormsModule y validaciones manuales. |
| Servicios | PatientService centraliza el consumo HTTP y el estado compartido. |
| Backend en JSON | El backend entrega respuestas JSON mediante Express. |
| Metodos REST | GET, POST, PUT, PATCH y DELETE para pacientes, citas y reportes. |
| Herramientas de prueba | Archivo api-tests.http para probar rutas del backend. |
| Consumo de servicios REST | Angular consume la API con HttpClient. |
| Base de datos | PostgreSQL con script schema.sql, restricciones y validaciones. |

## Unidad 3: Integracion avanzada mantenida en Angular

Aunque el silabo menciona otros frameworks, este proyecto fue solicitado completamente en Angular. Por eso, la Unidad 3 se evidencia sin agregar otro framework al codigo del proyecto, reforzando los mismos conceptos avanzados dentro de Angular y Express.

| Tema conceptual de la unidad | Adaptacion en CitaControl Angular |
|---|---|
| Componentes de frontend | Componentes Angular standalone organizados por responsabilidad. |
| Navegacion | Angular Router reemplaza cualquier otro sistema de rutas. |
| Formularios | FormsModule, ngModel, validaciones manuales y mensajes de error. |
| Estado de la aplicacion | Servicio Angular inyectable con estado compartido. |
| Consumo de API | HttpClient consume el backend REST. |
| Integracion frontend-backend | Angular se comunica con Node.js + Express por HTTP. |
| Express JS | Backend real del sistema con rutas, controladores, middleware y PostgreSQL. |
