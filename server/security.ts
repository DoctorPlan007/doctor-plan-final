import { Request, Response, NextFunction } from 'express';

/**
 * 🔐 Middleware de validación de token de sesión
 */
export function validateSessionToken(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['x-session-token'];

  if (!token || typeof token !== 'string') {
    return res.status(401).json({ error: 'Token de sesión inválido' });
  }

  // Validar formato del token (base64)
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    if (!decoded.includes('-')) {
      throw new Error('Formato inválido');
    }
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
}

/**
 * 🚫 Middleware para detectar honeypot
 */
export function detectHoneypot(req: Request, res: Response, next: NextFunction) {
  const honeypotValue = req.body.hp_id_field;

  if (honeypotValue) {
    console.warn('[SECURITY] Honeypot triggered:', {
      ip: req.ip,
      userAgent: req.get('user-agent'),
      timestamp: new Date().toISOString(),
    });

    // Log para bloqueo de IP
    logSecurityEvent('honeypot_triggered', {
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(403).json({ error: 'Acceso denegado' });
  }

  next();
}

/**
 * 📋 Función de logging de eventos de seguridad
 */
export async function logSecurityEvent(eventType: string, details: any) {
  console.log(`[SECURITY_LOG] ${eventType}:`, {
    ...details,
    timestamp: new Date().toISOString(),
  });

  // En producción, enviar a servicio de logging (Sentry, DataDog, etc.)
}

/**
 * 🔒 Validador de datos sensibles
 */
export function validateSensitiveData(data: any): boolean {
  const sensitiveFields = ['rut', 'email', 'telefono', 'renta_imponible'];
  const hasSensitiveData = sensitiveFields.some((field) => field in data);

  if (!hasSensitiveData) {
    return true;
  }

  // Validar que los datos cumplan con reglas básicas
  if (data.renta_imponible && data.renta_imponible < 0) {
    return false;
  }

  if (data.email && !isValidEmail(data.email)) {
    return false;
  }

  return true;
}

/**
 * ✉️ Validador de email
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 🛡️ Rate limiting simple (en memoria)
 */
const requestCounts = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60000; // 1 minuto
const RATE_LIMIT_MAX_REQUESTS = 10;

export function rateLimitMiddleware(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || 'unknown';
  const now = Date.now();

  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, []);
  }

  const timestamps = requestCounts.get(ip)!;
  const recentRequests = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW);

  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta más tarde.' });
  }

  recentRequests.push(now);
  requestCounts.set(ip, recentRequests);

  next();
}
