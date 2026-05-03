// ====================================================================
// PROTOCOLO DE BLINDAJE DE INCOPIABILIDAD Y ACCESO A LA LÓGICA PROPIETARIA
// Propósito: Aislar el Back-end de IA y Cálculo (lo incopiable).
// ====================================================================

/**
 * 🔒 CONFIGURACIÓN DE SEGURIDAD
 * URLs y tokens para el microservicio blindado
 */
export const SECURITY_CONFIG = {
  PRIVATE_API_URL: import.meta.env.VITE_API_URL || 'https://api.doctorplan.cl/v1/secure-engine',
  SESSION_TOKEN_HEADER: 'X-Session-Token',
  HONEYPOT_FIELD_NAME: 'hp_id_field',
  ANTI_SCRAPING_ENABLED: true,
  REQUEST_TIMEOUT_MS: 30000,
};

/**
 * 🔒 FUNCIÓN CLAVE: Solicita el cálculo al servidor blindado.
 * El front-end solo envía los datos y recibe el resultado. Nunca ve la fórmula.
 */
export async function fetchProtectedCalculation(userData: any): Promise<any> {
  try {
    // [BLINDAJE TÉCNICO]: Usar un token de sesión para autenticar el origen
    const sessionToken = generateSessionToken();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SECURITY_CONFIG.REQUEST_TIMEOUT_MS);

    const response = await fetch(`${SECURITY_CONFIG.PRIVATE_API_URL}/calculate-risk-stacking`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        [SECURITY_CONFIG.SESSION_TOKEN_HEADER]: sessionToken,
      },
      body: JSON.stringify(userData),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`[Server Error] La solicitud fue rechazada por el servidor blindado.`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error en la conexión blindada:', error);
    throw new Error(`¡Uy! Ha fallado nuestra conexión segura. Por favor, intenta de nuevo en un momento.`);
  }
}

/**
 * 🛡️ GENERADOR DE TOKEN DE SESIÓN
 * Crea un token único para cada sesión (previene reutilización)
 */
export function generateSessionToken(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  const userAgent = navigator.userAgent;
  const hash = btoa(`${timestamp}-${random}-${userAgent}`);
  return hash;
}

/**
 * 🚫 PROTOCOLO DE ANTI-SCRAPING ACTIVO (Función para el Honeypot)
 * Si esta función es llamada por un bot, se bloquea.
 */
export function initializeHoneypot(formRef: React.RefObject<HTMLFormElement>): void {
  if (!SECURITY_CONFIG.ANTI_SCRAPING_ENABLED || !formRef.current) {
    return;
  }

  // 1. Inyectar un campo oculto (CSS: display: none) al formulario.
  const honeypotInput = document.createElement('input');
  honeypotInput.type = 'text';
  honeypotInput.name = SECURITY_CONFIG.HONEYPOT_FIELD_NAME;
  honeypotInput.style.display = 'none';
  honeypotInput.setAttribute('aria-hidden', 'true');
  honeypotInput.setAttribute('tabindex', '-1');

  formRef.current.appendChild(honeypotInput);

  // 2. Interceptar el envío del formulario
  const originalSubmit = formRef.current.onsubmit;
  formRef.current.onsubmit = (event: SubmitEvent) => {
    const honeypotValue = (honeypotInput as HTMLInputElement).value;

    // 3. Si el campo tiene un valor, significa que un BOT lo llenó.
    if (honeypotValue) {
      console.warn('[SECURITY] Honeypot triggered: Bot detected');
      event.preventDefault();
      logSecurityEvent('honeypot_triggered', { honeypotValue });
      return false;
    }

    // Continuar con el envío normal
    if (originalSubmit) {
      return originalSubmit.call(formRef.current, event);
    }
  };

  console.log('[SECURITY] Honeypot de Anti-Scraping inicializado.');
}

/**
 * 📋 FUNCIÓN DE LOGGING DE SEGURIDAD
 * Registra eventos de seguridad para monitoreo
 */
export async function logSecurityEvent(eventType: string, details: any): Promise<void> {
  try {
    await fetch(`${SECURITY_CONFIG.PRIVATE_API_URL}/security-log`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        eventType,
        details,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
      }),
    });
  } catch (error) {
    console.error('Error logging security event:', error);
  }
}

/**
 * 🔐 VALIDADOR DE DATOS SENSIBLES
 * Asegura que los datos sensibles no se envíen sin encriptación
 */
export function validateSensitiveData(data: any): boolean {
  const sensitiveFields = ['rut', 'email', 'telefono', 'renta_imponible'];
  const hasSensitiveData = sensitiveFields.some((field) => field in data);

  if (hasSensitiveData && !isSecureConnection()) {
    console.warn('[SECURITY] Intento de envío de datos sensibles sin conexión segura');
    return false;
  }

  return true;
}

/**
 * 🔒 VERIFICADOR DE CONEXIÓN SEGURA
 * Asegura que la conexión sea HTTPS
 */
export function isSecureConnection(): boolean {
  return window.location.protocol === 'https:' || window.location.hostname === 'localhost';
}
