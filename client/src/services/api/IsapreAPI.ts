// ====================================================================
// SERVICIOS DE DATOS (src/services/api/IsapreAPI.ts)
// Simula la obtención de planes y reglas desde Microservicios.
// ====================================================================

import { IPlanIsapre, ICotizanteData, ICalculatedResult } from '@/types/isapre';

const UF_ACTUAL = 37500; // Valor del día (Debe venir de una API de CMF)

/**
 * 📊 Simulación: Obtiene los factores de riesgo desde el Microservicio de Reglas.
 * Esto es clave para la flexibilidad legal. Si la ley cambia, solo se actualiza el backend.
 */
const getFactorRiesgo = (edad: number, sexo: 'M' | 'F', isapre: string): number => {
  // NOTA: En producción, esto sería una llamada API a la base de datos de reglas
  if (isapre === 'Colmena') {
    if (sexo === 'M' && edad > 45) return 1.6;
    if (sexo === 'F' && edad < 35) return 1.3;
  }
  if (isapre === 'Banmedica') {
    if (sexo === 'F' && edad < 30) return 1.25;
    if (sexo === 'M' && edad > 50) return 1.55;
  }
  return 1.1; // Factor de riesgo por defecto
};

/**
 * 🏥 Simulación: Obtiene la lista de planes verificados.
 * (Fecha de actualización es la métrica E-E-A-T).
 */
export const fetchAllPlans = async (): Promise<IPlanIsapre[]> => {
  const today = new Date().toISOString().split('T')[0];

  return [
    {
      id: 'P001',
      isapre: 'Colmena',
      nombre: 'Plan Select Plus',
      UF_base: 5.5,
      cobertura_ambulatoria: 78,
      tope_anual_UF: 350,
      incluye_caec: true,
      red_preferente: 'Clínica Alemana',
      fecha_ultima_actualizacion: today,
    },
    {
      id: 'P002',
      isapre: 'Banmedica',
      nombre: 'Plan Silver Abierto',
      UF_base: 4.9,
      cobertura_ambulatoria: 82,
      tope_anual_UF: 280,
      incluye_caec: true,
      red_preferente: 'Libre',
      fecha_ultima_actualizacion: today,
    },
    {
      id: 'P003',
      isapre: 'Consalud',
      nombre: 'Plan Focus GES',
      UF_base: 4.1,
      cobertura_ambulatoria: 70,
      tope_anual_UF: 200,
      incluye_caec: false,
      red_preferente: 'Red UC CHRISTUS',
      fecha_ultima_actualizacion: today,
    },
    {
      id: 'P004',
      isapre: 'NuevaMasvida',
      nombre: 'Plan Integral Plus',
      UF_base: 4.7,
      cobertura_ambulatoria: 75,
      tope_anual_UF: 320,
      incluye_caec: true,
      red_preferente: 'Red Integrada',
      fecha_ultima_actualizacion: today,
    },
    {
      id: 'P005',
      isapre: 'CruzBlanca',
      nombre: 'Plan Protección Total',
      UF_base: 5.2,
      cobertura_ambulatoria: 80,
      tope_anual_UF: 380,
      incluye_caec: true,
      red_preferente: 'Clínica Las Condes',
      fecha_ultima_actualizacion: today,
    },
  ];
};

/**
 * 📊 Obtener valor actual de UF desde API externa (simulado)
 */
export const fetchUFValue = async (): Promise<number> => {
  try {
    // En producción: const response = await fetch('https://api.cmfchile.cl/api/uf/latest');
    // const data = await response.json();
    // return data.value;
    return UF_ACTUAL;
  } catch (error) {
    console.error('Error fetching UF value:', error);
    return UF_ACTUAL; // Fallback
  }
};

/**
 * 💰 Calcular costo de un plan
 */
export const calculatePlanCost = (
  plan: IPlanIsapre,
  data: ICotizanteData
): Omit<ICalculatedResult, 'plan'> => {
  // 1. Cotización Legal Base (7%)
  const cotizacionLegalCLP = data.renta_imponible * 0.07;
  const cotizacionLegalUF = cotizacionLegalCLP / UF_ACTUAL;

  // 2. Aplicación del Factor de Riesgo (Dato flexible)
  const factorRiesgo = getFactorRiesgo(data.edad_cotizante, data.sexo_cotizante, plan.isapre);

  // 3. Precio Final del Plan
  const precioBaseUF = plan.UF_base * (1 + data.cargas_familiares * 0.15); // Factor de cargas
  const precioFinalUF = precioBaseUF * factorRiesgo;

  // 4. Cotización Adicional (Lo que el usuario paga extra al 7%)
  const cotizacionAdicionalUF = Math.max(0, precioFinalUF - cotizacionLegalUF);

  // 5. Copago Estimado (para la UX/Transparencia)
  const copagoPromedioAnualCLP = 500000; // Simulación de gasto promedio
  const copagoEstimadoCLP = Math.round(
    copagoPromedioAnualCLP * (1 - plan.cobertura_ambulatoria / 100)
  );

  // 6. Beneficio del Stacking (Doctor Plan Innovation)
  const stackingBenefit = Math.max(0, plan.tope_anual_UF - precioFinalUF);

  return {
    costoMensualUF: precioFinalUF,
    cotizacionAdicionalUF: cotizacionAdicionalUF,
    copagoEstimadoCLP: copagoEstimadoCLP,
    stackingBenefit: stackingBenefit,
  };
};

/**
 * 🔄 Calcular todos los planes para un cotizante
 */
export const calculateAllPlans = async (
  cotizanteData: ICotizanteData
): Promise<ICalculatedResult[]> => {
  const plans = await fetchAllPlans();

  const results: ICalculatedResult[] = plans.map((plan) => ({
    ...calculatePlanCost(plan, cotizanteData),
    plan,
  }));

  // Ordenar por costo mensual
  return results.sort((a, b) => a.costoMensualUF - b.costoMensualUF);
};
