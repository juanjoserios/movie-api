# 🎬 Movies REST API (`v1.0.0`)

API RESTful desarrollada con **Node.js**, **Express**, **TypeScript** y **MongoDB Atlas** (Mongoose) siguiendo una arquitectura limpia en capas (`Routes`, `Controllers`, `Services`, `Models`, `Middlewares`).

> **Estado del proyecto:** `v1.0.0` — CRUD de películas funcional y listo para pruebas (por ejemplo, vía Postman). El módulo de usuarios y autenticación (Login/JWT) se encuentra en desarrollo para próximas versiones.

---

## 🛠️ Tecnologías

* **Runtime & Framework:** Node.js + Express v5
* **Lenguaje:** TypeScript
* **Base de datos:** MongoDB Atlas + Mongoose
* **Herramientas de desarrollo:** `tsx` (hot-reload), `dotenv`

---

## 📁 Estructura del proyecto

```text
src/
├── config/
│   └── database.ts        # Conexión a MongoDB Atlas
├── controllers/
│   └── movieController.ts # Lógica de entrada/salida HTTP y validaciones
├── middlewares/
│   └── errorHandler.ts    # Logger de peticiones, manejo de 404 y errores 500
├── models/
│   └── movieModel.ts      # Esquema y modelo de Mongoose
├── routes/
│   └── movieRoutes.ts     # Definición de endpoints de películas
├── services/
│   └── movieService.ts    # Lógica de negocio y consultas a la DB
├── types/
│   └── movie.ts           # Interfaces de TypeScript
└── app.ts                 # Punto de entrada y configuración de Express
```

---

## ⚙️ Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/juanjoserios/movie-api.git
   cd movie-api-v1
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Creá un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=tu_connection_string_de_mongodb_atlas
   ```

4. **Ejecutar el servidor:**
   * **Modo desarrollo** (con recarga automática):
     ```bash
     npm run dev
     ```
   * **Compilar y ejecutar en producción:**
     ```bash
     npm run build
     npm start
     ```

El servidor quedará escuchando en `http://localhost:3000`.

---

## 📌 Endpoints de la API (`/api/movies`)

| Método | Endpoint | Descripción | Códigos de estado |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/movies` | Obtiene el listado de todas las películas | `200`, `500` |
| `GET` | `/api/movies/:id` | Obtiene una película por su ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/movies` | Crea una nueva película | `201`, `400`, `500` |
| `PUT` | `/api/movies/:id` | Actualiza una película existente | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/movies/:id` | Elimina una película por su ID | `200`, `400`, `404`, `500` |

### Modelo de datos (`Movie`)

| Campo | Tipo | Requerido | Validaciones |
| :--- | :--- | :--- | :--- |
| `title` | `string` | Sí | Se eliminan espacios extra (`trim`) |
| `gender` | `string` | Sí | Género de la película (`trim`) |
| `rating` | `number` | Sí | Valor numérico entre `1` y `5` |

### Ejemplos para probar en Postman

#### Crear una película (`POST /api/movies`)
**Body (`raw` -> `JSON`):**
```json
{
  "title": "Inception",
  "gender": "Sci-Fi",
  "rating": 5
}
```

**Respuesta exitosa (`201 Created`):**
```json
{
  "title": "Inception",
  "gender": "Sci-Fi",
  "rating": 5,
  "createdAt": "2026-12-01T03:00:00.000Z",
  "updatedAt": "2026-12-01T03:00:00.000Z",
  "id": "674b8c9e1234567890abcdef"
}
```

#### Actualizar una película (`PUT /api/movies/:id`)
**Body (`raw` -> `JSON`):**
```json
{
  "rating": 4
}
```

---

## 🗺️ Próximas versiones (Roadmap)

- [x] **v1.0.0:** CRUD completo de películas, validaciones de ID/esquema y middlewares de error.
- [ ] **v1.1.0:** Modelo y endpoints de usuarios (registro e inicio de sesión).
- [ ] **v1.2.0:** Autenticación con JWT y protección de rutas.
