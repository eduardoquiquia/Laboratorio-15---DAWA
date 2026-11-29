# Guía de despliegue: Mini Marketplace

El orden importa: primero el backend (Render), luego el frontend (Vercel) y al final se actualiza CORS en Render con el dominio real de Vercel.

## 1. Base de datos (Railway)

La base MySQL de Railway ya está en uso. Las tablas nuevas (`users`, `categories`, `SequelizeMeta`) y las columnas `CategoryId` e `ImageUrl` de `products` las crean automáticamente las migraciones al iniciar el backend. No hace falta ejecutar SQL manual y no se pierden datos.

En Railway → servicio MySQL → **Connect** → *Public network*, copia el host y el puerto públicos (por ejemplo `xxxx.proxy.rlwy.net` y su puerto). Render no está dentro de la red privada de Railway, así que necesita los datos públicos.

## 2. Backend en Render

1. Sube el repositorio `backend-marketplace` a GitHub (lo haces tú: `git remote add origin …` y `git push`).
2. En Render, crea un **New → Web Service** desde ese repositorio. También puedes usar **Blueprint** con el `render.yaml` incluido.
   - Build command: `npm install`
   - Start command: `npm start`
3. En **Environment**, define:

| Variable | Valor |
|---|---|
| `DB_HOST` / `DB_PORT` | Host y puerto públicos de Railway |
| `DB_NAME` / `DB_USER` / `DB_PASSWORD` | Datos de la base de Railway |
| `JWT_SECRET` | Cadena aleatoria de 32 caracteres o más (la misma en Vercel) |
| `JWT_EXPIRES_IN` | `8h` |
| `ADMIN_USERNAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Administrador inicial |
| `CORS_ORIGINS` | Temporalmente `http://localhost:3000` (ver paso 4) |

4. Comprueba que `https://<tu-servicio>.onrender.com/` responda `{"message":"API E-commerce funcionando"}`.

## 3. Frontend en Vercel

1. Sube el repositorio `frontend-marketplace` a GitHub e impórtalo en Vercel (Framework: Next.js).
2. En **Settings → Environment Variables**, define:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://<tu-servicio>.onrender.com/api` |
| `JWT_SECRET` | Exactamente el mismo valor que en Render |

3. Despliega y anota el dominio, por ejemplo `https://mini-marketplace.vercel.app`.

## 4. CORS

En Render, actualiza `CORS_ORIGINS` con el dominio de Vercel, sin barra final. Se pueden separar varios con comas:

```
CORS_ORIGINS=https://mini-marketplace.vercel.app,http://localhost:3000
```

Guarda la variable para que Render reinicie el servicio. Solo los orígenes listados reciben cabeceras CORS. Los métodos permitidos son `GET, POST, PUT, DELETE, OPTIONS` y las cabeceras `Content-Type, Authorization`.

> El frontend consume la API desde su servidor (Server Components y Server Actions), así que esas llamadas no pasan por CORS. Aun así, la lista blanca protege la API de solicitudes hechas desde navegadores en otros dominios.

## 5. Verificación

- Abrir el dominio de Vercel: debe redirigir a `/login`.
- Iniciar sesión con el administrador: el catálogo carga con imágenes y aparece el enlace **Administración**.
- Crear, editar y eliminar un producto desde `/admin`.
- Registrar un usuario nuevo (rol CUSTOMER): ve el catálogo y el detalle, y al abrir `/admin` se le redirige con "Acceso denegado".
