import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { rateLimitMiddleware } from "./security";
import calculationRoutes from "./routes/calculation";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware de seguridad y parseo
  app.use(express.json({ limit: '10kb' })); // Limitar tamaño de payload
  app.use(express.urlencoded({ limit: '10kb', extended: true }));

  // Rate limiting
  app.use(rateLimitMiddleware);

  // CORS (configurar según dominio en producción)
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
    res.header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, X-Session-Token');
    res.header('X-Content-Type-Options', 'nosniff');
    res.header('X-Frame-Options', 'DENY');
    next();
  });

  // Rutas de API blindada
  app.use('/api/v1/secure-engine', calculationRoutes);

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Servir archivos estáticos desde el directorio 'public' dentro de 'dist'
  const staticPath = path.resolve(__dirname, "public");

  app.use(express.static(staticPath));

  // Manejar el enrutamiento del lado del cliente - servir index.html para todas las rutas
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`[SERVER] Doctor Plan running on http://localhost:${port}/`);
    console.log(`[SECURITY] Rate limiting enabled`);
    console.log(`[API] Endpoints available at /api/v1/secure-engine`);
  });
}

startServer().catch(console.error);
