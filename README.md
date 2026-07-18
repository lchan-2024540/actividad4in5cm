# Ejemplo TS 2 - CRUD de Usuarios

Proyecto en TypeScript que administra usuarios con dos formas de uso:

1. **Menú de consola** (login + CRUD por `readline`)
2. **API REST con Express** (mismo CRUD, para probar desde Postman)

Ambas formas comparten la misma lógica (`UsuarioService` y `UsuarioRepository`), así que los datos se guardan en el mismo archivo: `src/data/usuarios.json`.

## Requisitos

- Node.js 18+
- pnpm

## Instalación

```
pnpm install
```

## Uso 1: Menú de consola

```
pnpm run dev
```

Pide usuario y contraseña (`admin` / `1234`) y luego muestra el menú con las opciones: Agregar, Listar, Buscar, Actualizar, Eliminar, Salir.

## Uso 2: API con Express (para Postman)

```
pnpm run api
```

Levanta el servidor en `http://localhost:3000`. Debe salir en consola:

```
Servidor corriendo en http://localhost:3000
```

### Endpoints disponibles

| Método | Ruta                  | Body (JSON)                                              | Descripción                |
|--------|-----------------------|------------------------------------------------------------|-----------------------------|
| POST   | `/api/auth/login`     | `{ "usuario": "admin", "contrasena": "1234" }`             | Login                       |
| GET    | `/api/usuarios`       | -                                                            | Lista todos los usuarios    |
| GET    | `/api/usuarios/:id`   | -                                                            | Busca un usuario por ID     |
| POST   | `/api/usuarios`       | `{ "id", "nombre", "correo", "edad", "rol", "estado" }`     | Crea un usuario             |
| PUT    | `/api/usuarios/:id`   | `{ "nombre", "correo", "edad", "rol", "estado" }`           | Actualiza un usuario        |
| DELETE | `/api/usuarios/:id`   | -                                                            | Elimina un usuario          |

**Notas:**
- El correo solo se acepta con dominio `gmail.com`, `outlook.com` o `yahoo.com`.
- `rol` acepta `ADMIN` o `USER`. `estado` acepta `activo`, `inactivo` o `nulo`.
- Si el `id` ya existe, `POST /api/usuarios` responde `409 Conflict`.
- Si el `id` no existe, `GET/PUT/DELETE /api/usuarios/:id` responden `404 Not Found`.

### Probar con Postman

1. Importa `postman_collection.json` en Postman (`Import` → arrastra el archivo).
2. Asegúrate de que el servidor esté corriendo (`pnpm run api`).
3. Ejecuta las peticiones ya armadas en la colección **"Ejemplo TS 2 - CRUD Usuarios"**.

## Estructura del proyecto

```
src/
├── auth/            # Login para el menú de consola
├── controllers/      # Lógica de cada endpoint de la API
├── data/              # Persistencia en JSON (usuarios.json)
├── menu/              # Menú de consola (readline)
├── models/            # Interfaces y tipos (Usuario, Rol, Estado)
├── routes/            # Rutas de Express
├── services/          # Lógica de negocio (UsuarioService)
├── utils/             # Validaciones y utilidades
├── index.ts           # Punto de entrada del menú de consola
└── server.ts          # Punto de entrada de la API
```
