# API Inventarios

API REST desarrollada con **Node.js, Express, Prisma y PostgreSQL** para gestionar los productos de la aplicación **inventarios_app**. Desplegada en **Render**.

## Endpoints

- `GET /` — Verifica que la API está funcionando.
- `GET /products` — Lista todos los productos.
- `POST /products` — Crea un nuevo producto.
- `PUT /products/:id` — Actualiza un producto por ID.
- `DELETE /products/:id` — Elimina un producto por ID.

## Variables de entorno

Copiar `.env.example` a `.env` y configurar:

```env
DATABASE_URL="postgresql://usuario:clave@host:5432/basededatos"