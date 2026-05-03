// ====================================================================
// TIPADO Y CONTRATOS DE DATOS (src/types/isapre.ts)
// TypeScript para garantizar la precisión y la solidez.
// ====================================================================

/**
 * 🏥 Interfaz para un plan de Isapre
 */
export interface IPlanIsapre {
  id: string;
  isapre: 'Colmena' | 'Banmedica' | 'Consalud' | 'NuevaMasvida' | 'CruzBlanca';
  nombre: string;
  UF_base: number;
  cobertura_ambulatoria: number; // %
  tope_anual_UF: number;
  incluye_caec: boolean; // Cobertura de Accidentes del Estudiante
  red_preferente: string;
  fecha_ultima_actualizacion: string; // Métrica de Confianza (T)
}

/**
 * 👤 Interfaz para datos del cotizante
 */
export interface ICotizanteData {
  renta_imponible: number; // CLP
  region: string;
  edad_cotizante: number;
  sexo_cotizante: 'M' | 'F';
  cargas_familiares: number;
  miedo_principal?: string; // Campo de emoción (Doctor Plan)
}

/**
 * 📊 Interfaz para resultado de cálculo
 */
export interface ICalculatedResult {
  plan: IPlanIsapre;
  costoMensualUF: number;
  cotizacionAdicionalUF: number;
  copagoEstimadoCLP: number;
  stackingBenefit?: number; // Beneficio del Stacking (Doctor Plan)
}

/**
 * 🔍 Interfaz para respuesta de API protegida
 */
export interface IProtectedAPIResponse {
  success: boolean;
  data?: ICalculatedResult[];
  error?: string;
  timestamp: string;
}

/**
 * 📋 Interfaz para evento de seguridad
 */
export interface ISecurityEvent {
  eventType: string;
  details: any;
  timestamp: string;
  userAgent: string;
}
