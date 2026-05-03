import { Router, Request, Response } from 'express';
import { validateSessionToken, detectHoneypot, validateSensitiveData, logSecurityEvent } from '../security';

const router = Router();

/**
 * 🔐 Endpoint blindado para cálculo de riesgo y stacking
 * POST /calculate-risk-stacking
 */
router.post('/calculate-risk-stacking', validateSessionToken, detectHoneypot, async (req: Request, res: Response) => {
  try {
    const userData = req.body;

    // Validar datos sensibles
    if (!validateSensitiveData(userData)) {
      return res.status(400).json({ error: 'Datos inválidos' });
    }

    // Extraer datos del usuario
    const { renta_imponible, edad_cotizante, sexo_cotizante, cargas_familiares, miedo_principal } = userData;

    // Validaciones básicas
    if (!renta_imponible || !edad_cotizante || !sexo_cotizante) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    // 🔒 LÓGICA PROPIETARIA (BLINDADA EN SERVIDOR)
    // Esta es la fórmula secreta que NO se expone al cliente
    const UF_ACTUAL = 37500; // Obtener de API externa en producción

    // Factor de riesgo (tabla legal, actualizable sin cambiar código)
    const factorRiesgo = getFactorRiesgoLegal(edad_cotizante, sexo_cotizante);

    // Cálculo de cotización legal
    const cotizacionLegalCLP = renta_imponible * 0.07;
    const cotizacionLegalUF = cotizacionLegalCLP / UF_ACTUAL;

    // Planes disponibles (obtener de BD en producción)
    const planes = getPlanesCotizacion();

    // Calcular costo para cada plan
    const resultados = planes.map((plan) => {
      const precioBaseUF = plan.UF_base * (1 + (cargas_familiares || 0) * 0.15);
      const precioFinalUF = precioBaseUF * factorRiesgo;
      const cotizacionAdicionalUF = Math.max(0, precioFinalUF - cotizacionLegalUF);
      const stackingBenefit = Math.max(0, plan.tope_anual_UF - precioFinalUF);

      return {
        plan,
        costoMensualUF: precioFinalUF,
        cotizacionAdicionalUF,
        copagoEstimadoCLP: calcularCopago(plan.cobertura_ambulatoria),
        stackingBenefit,
      };
    });

    // Log de cálculo exitoso
    logSecurityEvent('calculation_success', {
      edad: edad_cotizante,
      sexo: sexo_cotizante,
      miedo: miedo_principal,
      planesCalculados: resultados.length,
    });

    return res.json({
      success: true,
      data: resultados.sort((a, b) => a.costoMensualUF - b.costoMensualUF),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[CALCULATION_ERROR]:', error);
    logSecurityEvent('calculation_error', { error: String(error) });

    return res.status(500).json({
      success: false,
      error: 'Error en el cálculo. Por favor, intenta más tarde.',
    });
  }
});

/**
 * 📊 Obtener factor de riesgo legal (tabla actualizable)
 * En producción, esto vendría de una base de datos
 */
function getFactorRiesgoLegal(edad: number, sexo: 'M' | 'F'): number {
  // Tabla de factores legales (actualizable sin cambiar código)
  if (edad < 25) return 0.9;
  if (edad < 35) return sexo === 'F' ? 1.0 : 1.05;
  if (edad < 45) return 1.1;
  if (edad < 55) return sexo === 'F' ? 1.25 : 1.35;
  return 1.5;
}

/**
 * 🏥 Obtener planes de cotización
 * En producción, esto vendría de una base de datos
 */
function getPlanesCotizacion() {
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
  ];
}

/**
 * 💰 Calcular copago estimado
 */
function calcularCopago(cobertura: number): number {
  const gastoPromedioAnual = 500000;
  return Math.round(gastoPromedioAnual * (1 - cobertura / 100));
}

/**
 * 📋 Endpoint de logging de seguridad
 * POST /security-log
 */
router.post('/security-log', (req: Request, res: Response) => {
  const { eventType, details, timestamp, userAgent } = req.body;

  logSecurityEvent(eventType, {
    ...details,
    userAgent,
    ip: req.ip,
  });

  return res.json({ success: true });
});

export default router;
