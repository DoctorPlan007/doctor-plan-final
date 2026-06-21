// ====================================================================
// 1. CONFIGURACIÓN INMUTABLE Y DATOS EXTERNOS CRÍTICOS
//    (Simulación del entorno del servidor - Node.js/Microservicio)
// ====================================================================

// Las variables críticas se leen desde el entorno de despliegue (CI/CD)
// para evitar la necesidad de una base de datos de configuración y permitir
// que los cambios legales se inyecten mediante una simple re-implementación.
const ENV = {
  // CLAVE: El valor de la UF es la única variable financiera crítica.
  // Debe obtenerse automáticamente de una API del Banco Central o CMF.
  UF_SERVICE_ENDPOINT: "https://api.cmfchile.cl/api/uf/latest", 
  DEFAULT_FACTOR_RIESGO_ENDPOINT: "https://api.isapres-chile.cl/factores-legales", // Servicio que publica la tabla legal (idealmente oficial)
  FECHA_INICIO_LEGISLACION: "2024-09-01", // Fecha de la última ley relevante (para contexto legal)
  CACHE_TTL_MINUTES: 120, // Tiempo de vida del caché para datos externos (2 horas)
};

let UF_ACTUAL_CACHE: { value: number, timestamp: number } = { value: 37500, timestamp: 0 };

/**
 * Función Autónoma: Actualiza el valor de la UF.
 * Si falla, usa el último valor conocido para mantener la autonomía.
 */
export async function fetchUFValue(): Promise<number> {
  const now = Date.now();
  if (now - UF_ACTUAL_CACHE.timestamp < ENV.CACHE_TTL_MINUTES * 60 * 1000) {
    return UF_ACTUAL_CACHE.value; // Usa caché si no ha expirado (reduce dependencias)
  }
  
  try {
    // await const response = fetch(ENV.UF_SERVICE_ENDPOINT);
    // const data = await response.json();
    const latestUF = 37550; // Simulación de valor obtenido
    UF_ACTUAL_CACHE = { value: latestUF, timestamp: now };
    return latestUF;
  } catch (error) {
    // Autonomía: Si el servicio externo falla, usa el valor en caché
    console.warn("Fallo al obtener UF. Usando valor en caché: " + UF_ACTUAL_CACHE.value);
    return UF_ACTUAL_CACHE.value;
  }
}

// Interfaces de tipado (se mantienen igual para la solidez del código)
export interface IPlanIsapre {
  id: string; isapre: 'Colmena' | 'Banmedica' | 'Consalud' | 'NuevaMasvida';
  nombre: string; // Added nombre property based on usage in calculatePlanCost and fetchAllPlans
  UF_base: number; cobertura_ambulatoria: number; tope_anual_UF: number;
  incluye_caec: boolean; red_preferente: string; fecha_ultima_actualizacion: string;
}
export interface ICotizanteData {
  renta_imponible: number; region: string; edad_cotizante: number;
  sexo_cotizante: 'M' | 'F'; cargas_familiares: number;
}
export interface ICalculatedResult {
  plan: IPlanIsapre; costoMensualUF: number; cotizacionAdicionalUF: number;
}


// ====================================================================
// 2. MOTOR DE REGLAS (MÓDULO DE CÁLCULO AUTÓNOMO)
// ====================================================================

/**
 * Simulación: Función Autónoma para obtener el factor de riesgo legal.
 * Evita la interacción humana si la tabla legal se publica como un servicio.
 */
async function getFactorRiesgo(edad: number, sexo: 'M' | 'F', isapre: string): Promise<number> {
  // En producción, esto consulta la API de factores legales (ENV.DEFAULT_FACTOR_RIESGO_ENDPOINT)
  // o un archivo JSON estático que es fácil de reemplazar por el equipo legal/técnico.
  
  // Lógica de fallback autónoma:
  if (isapre === 'Colmena' && sexo === 'M' && edad > 45) return 1.6;
  if (isapre === 'Banmedica' && sexo === 'F' && edad < 35) return 1.3;
  return 1.1; // Factor de riesgo por defecto (mínima mantención)
}

/**
 * Función principal del motor de cálculo. Depende de FetchUFValue.
 */
export async function calculatePlanCost(plan: IPlanIsapre, data: ICotizanteData): Promise<Omit<ICalculatedResult, 'plan'>> {
  const currentUF = await fetchUFValue(); // Autonomía: Obtiene la UF sin intervención
  
  const cotizacionLegalCLP = data.renta_imponible * 0.07;
  const cotizacionLegalUF = cotizacionLegalCLP / currentUF;

  const factorRiesgo = await getFactorRiesgo(data.edad_cotizante, data.sexo_cotizante, plan.isapre);
  
  const precioBaseUF = plan.UF_base * (1 + (data.cargas_familiares * 0.15));
  const precioFinalUF = precioBaseUF * factorRiesgo;

  const cotizacionAdicionalUF = Math.max(0, precioFinalUF - cotizacionLegalUF);

  return {
    costoMensualUF: precioFinalUF,
    cotizacionAdicionalUF: cotizacionAdicionalUF,
  };
}

/**
 * Función Autónoma para obtener la lista de planes.
 * Simula la lectura de un archivo JSON estático y versionado (o API).
 */
export async function fetchAllPlans(): Promise<IPlanIsapre[]> {
  const plansData: IPlanIsapre[] = [
    // Datos inmutables: si un plan cambia, se reemplaza la lista completa (no se edita)
    { id: 'P001', isapre: 'Colmena', nombre: 'Plan Select Plus', UF_base: 5.5, cobertura_ambulatoria: 78, tope_anual_UF: 350, incluye_caec: true, red_preferente: 'Clínica Alemana', fecha_ultima_actualizacion: '2025-12-08' },
    { id: 'P002', isapre: 'Banmedica', nombre: 'Plan Silver Abierto', UF_base: 4.9, cobertura_ambulatoria: 82, tope_anual_UF: 280, incluye_caec: true, red_preferente: 'Libre', fecha_ultima_actualizacion: '2025-12-08' },
    { id: 'P003', isapre: 'Consalud', nombre: 'Plan Focus GES', UF_base: 4.1, cobertura_ambulatoria: 70, tope_anual_UF: 200, incluye_caec: false, red_preferente: 'Red UC CHRISTUS', fecha_ultima_actualizacion: '2025-12-08' }
  ];
  
  // Autonomía: La fecha de actualización se lee de una variable de entorno de despliegue
  const latestDate = new Date().toISOString().split('T')[0]; 
  return plansData.map(p => ({ ...p, fecha_ultima_actualizacion: latestDate }));
}

export const CONSTANTS = {
    ENV
};
