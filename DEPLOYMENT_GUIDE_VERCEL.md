.

Vercel construirá y desplegará tu aplicación frontend. Una vez completado, te proporcionará una URL pública.

## 4. Despliegue del Backend (Node.js/Express) en Vercel (Serverless Function)

El backend de Node.js/Express puede ser desplegado en Vercel como una Serverless Function. Esto requiere una pequeña modificación en la estructura de tu proyecto.

1.  **Mover `server/index.js`:** Crea un nuevo directorio `api` en la raíz de tu proyecto (al mismo nivel que `client` y `server`). Mueve el archivo `dist/index.js` (el archivo compilado de tu backend) a `api/index.js`.

    ```bash
    # Después de ejecutar pnpm build en tu máquina local
    mkdir -p api
    mv dist/index.js api/index.js
    ```

2.  **Configurar `vercel.json`:** Crea un archivo `vercel.json` en la raíz de tu proyecto con el siguiente contenido:

    ```json
    {
      "rewrites": [
        { "source": "/api/(.*)", "destination": "/api" }
      ]
    }
    ```
    Esto redirigirá todas las solicitudes a `/api/*` a tu serverless function `api/index.js`.

3.  **Ajustar `server/index.ts` (localmente):** Asegúrate de que tu backend esté escuchando en un puerto dinámico (Vercel lo manejará automáticamente para serverless functions). Tu código actual ya lo hace (`const port = process.env.PORT || 3000;`).

4.  **Environment Variables para el Backend:** Si tu backend necesita variables de entorno (ej. `X-Session-Token`, claves de API), configúralas también en Vercel.

## 5. Conectar Frontend y Backend

En tu aplicación React, asegúrate de que las llamadas a la API apunten a la URL correcta. Si el frontend y el backend están desplegados en el mismo dominio de Vercel, puedes usar rutas relativas (ej. `/api/v1/secure-engine/calculate-risk-stacking`). Si están en dominios separados, usa la URL completa de tu backend serverless function.

## 6. Monitoreo y Mantenimiento

Una vez desplegado, utiliza el dashboard de Vercel para monitorear el rendimiento, los logs y cualquier error que pueda surgir. Configura alertas para mantener la aplicación funcionando sin problemas.

Con estos pasos, tendrás tu aplicación Doctor Plan desplegada de forma permanente y accesible al público.
