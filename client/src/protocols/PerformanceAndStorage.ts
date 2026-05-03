// ====================================================================
// PROTOCOLO DE RENDIMIENTO (CWV) Y ALMACENAMIENTO LOCAL (CONVERSIÓN)
// Propósito: Máxima velocidad y retención de usuario.
// ====================================================================

/**
 * ⚡ PROTOCOLO CWV: Inicialización de la Carga de Activos Críticos
 * Asegura que las micro-animaciones y fuentes se carguen primero (LCP).
 */
export function initializeCriticalAssets(): void {
  // CLAVE: Precarga de la animación del Avatar (SVG/Lottie) y fuentes de texto.
  // Esto asegura que el "rostro" del Doctor Plan aparezca instantáneamente,
  // garantizando una UX de calma inmediata y un LCP excelente.

  // 1. Precarga de fuentes críticas
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preloadCriticalFonts);
  } else {
    preloadCriticalFonts();
  }

  // 2. Precarga de imágenes críticas (Avatar SVG)
  preloadCriticalImages();

  // 3. Optimización de recursos
  optimizeResourceLoading();

  console.log('[PERFORMANCE] Assets críticos (SVG Avatar, fuentes) precargados.');
}

/**
 * 🔤 Precarga de fuentes críticas
 */
function preloadCriticalFonts(): void {
  const fontLinks = [
    { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', rel: 'stylesheet' },
    { href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap', rel: 'stylesheet' },
  ];

  fontLinks.forEach(({ href, rel }) => {
    const link = document.createElement('link');
    link.rel = rel;
    link.href = href;
    link.media = 'print';
    link.onload = function () {
      this.media = 'all';
    };
    document.head.appendChild(link);
  });
}

/**
 * 🖼️ Precarga de imágenes críticas
 */
function preloadCriticalImages(): void {
  const criticalImages = [
    '/images/avatar-doctor-plan.svg',
    '/images/logo-doctor-plan.png',
  ];

  criticalImages.forEach((src) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
}

/**
 * ⚙️ Optimización de carga de recursos
 */
function optimizeResourceLoading(): void {
  // Usar IntersectionObserver para lazy loading de imágenes no críticas
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach((img) => {
      imageObserver.observe(img);
    });
  }
}

/**
 * 💾 PROTOCOLO DE CONVERSIÓN: Persistencia de Sesión
 * Guarda el progreso del usuario si abandona el formulario, reduciendo la fricción.
 */
const STORAGE_KEY = 'doctor_plan_session_data';
const STORAGE_VERSION = '1.0';
const STORAGE_EXPIRY_HOURS = 24;

interface SessionData {
  version: string;
  timestamp: number;
  data: Record<string, any>;
}

/**
 * 💾 Guardar datos de sesión en localStorage
 */
export function saveSessionData(data: any): boolean {
  try {
    const sessionData: SessionData = {
      version: STORAGE_VERSION,
      timestamp: Date.now(),
      data,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionData));
    console.log('[STORAGE] Datos de sesión guardados exitosamente.');
    return true;
  } catch (e) {
    console.warn('[STORAGE] No se pudo guardar la sesión local:', e);
    return false;
  }
}

/**
 * 📂 Cargar datos de sesión desde localStorage
 */
export function loadSessionData(): any | null {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      console.log('[STORAGE] No hay datos de sesión previos.');
      return null;
    }

    const sessionData: SessionData = JSON.parse(storedData);

    // Validar versión
    if (sessionData.version !== STORAGE_VERSION) {
      console.warn('[STORAGE] Versión de sesión incompatible. Limpiando datos.');
      clearSessionData();
      return null;
    }

    // Validar expiración
    const expiryTime = sessionData.timestamp + STORAGE_EXPIRY_HOURS * 60 * 60 * 1000;
    if (Date.now() > expiryTime) {
      console.log('[STORAGE] Sesión expirada. Limpiando datos.');
      clearSessionData();
      return null;
    }

    console.log('[STORAGE] Datos de sesión recuperados exitosamente.');
    return sessionData.data;
  } catch (e) {
    console.warn('[STORAGE] Error al cargar la sesión local:', e);
    return null;
  }
}

/**
 * 🗑️ Limpiar datos de sesión
 */
export function clearSessionData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[STORAGE] Datos de sesión eliminados.');
  } catch (e) {
    console.warn('[STORAGE] Error al limpiar la sesión local:', e);
  }
}

/**
 * 🔄 Hook para manejar persistencia automática
 */
export function useSessionPersistence(data: any, shouldSave: boolean = true) {
  // Guardar datos cuando cambien
  if (shouldSave) {
    try {
      saveSessionData(data);
    } catch (e) {
      console.error('[STORAGE] Error en persistencia automática:', e);
    }
  }

  // Cargar datos al montar
  const loadedData = loadSessionData();
  return loadedData || data;
}

/**
 * 📊 Monitoreo de Core Web Vitals
 */
export function monitorCoreWebVitals(): void {
  // LCP (Largest Contentful Paint)
  if ('PerformanceObserver' in window) {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('[CWV] LCP:', lastEntry.renderTime || lastEntry.loadTime);
      });

      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      console.warn('[CWV] No se pudo monitorear LCP:', e);
    }

    // FID (First Input Delay)
    try {
      const fidObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          console.log('[CWV] FID:', entry.processingDuration);
        });
      });

      fidObserver.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      console.warn('[CWV] No se pudo monitorear FID:', e);
    }

    // CLS (Cumulative Layout Shift)
    try {
      const clsObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (!(entry as any).hadRecentInput) {
            console.log('[CWV] CLS:', (entry as any).value);
          }
        });
      });

      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      console.warn('[CWV] No se pudo monitorear CLS:', e);
    }
  }
}
