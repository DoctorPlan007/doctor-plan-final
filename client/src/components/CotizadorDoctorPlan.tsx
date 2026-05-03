import React, { useState, useRef, useEffect } from 'react';
import { useAvatarState, VOICE_OF_DOCTOR_PLAN, AvatarState } from '@/protocols/VoiceAndEmotion';
import { fetchProtectedCalculation, initializeHoneypot } from '@/protocols/SecurityAndBlindage';
import { saveSessionData, loadSessionData, initializeCriticalAssets, monitorCoreWebVitals } from '@/protocols/PerformanceAndStorage';
import DoctorMentor from './DoctorMentor';
import { calculateAllPlans } from '@/services/api/IsapreAPI';
import { ICotizanteData, ICalculatedResult } from '@/types/isapre';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const CotizadorDoctorPlan: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const { state, setAttention, setCalculating, setRelief, setIdle } = useAvatarState();
  const [mentorPaso, setMentorPaso] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ICalculatedResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [cotizanteData, setCotizanteData] = useState<ICotizanteData>(() => {
    const saved = loadSessionData();
    return saved || {
      renta_imponible: 1500000,
      region: 'Metropolitana',
      edad_cotizante: 35,
      sexo_cotizante: 'F',
      cargas_familiares: 1,
      miedo_principal: 'cancer',
    };
  });

  useEffect(() => {
    initializeCriticalAssets();
    monitorCoreWebVitals();
    if (formRef.current) {
      initializeHoneypot(formRef.current);
    }
  }, []);

  useEffect(() => {
    saveSessionData(cotizanteData);
  }, [cotizanteData]);

  const handleInputChange = (field: keyof ICotizanteData, value: any) => {
    setCotizanteData((prev) => ({ ...prev, [field]: value }));
    setAttention();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setCalculating();
    setMentorPaso(2); // Inicia el análisis

    try {
      const calculatedResults = await calculateAllPlans(cotizanteData);
      setResults(calculatedResults);
      setRelief();
      setMentorPaso(3); // Finaliza el análisis
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMsg);
      setAttention();
      setMentorPaso(1); // Vuelve al inicio en caso de error
    } finally {
      setLoading(false);
    }
  };

  const getMentorMessage = (currentState: AvatarState) => {
    if (currentState === 'Calculating') return VOICE_OF_DOCTOR_PLAN.CALCULATING;
    if (currentState === 'Relief') return VOICE_OF_DOCTOR_PLAN.SUCCESS_CALM;
    if (currentState === 'Attention') return VOICE_OF_DOCTOR_PLAN.ERROR_EMPATHY;
    return undefined;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-6 text-crema">
      <div className="flex justify-center mb-10">
        <DoctorMentor paso={mentorPaso} customMessage={getMentorMessage(state)} />
      </div>

      <Card className="glass-card border-gold/30">
        <CardHeader>
          <CardTitle className="text-3xl text-gold">Auditoría Senior de Salud</CardTitle>
          <CardDescription className="text-crema/70">
            Comencemos a blindar su futuro. Ingrese sus datos para el análisis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            {/* Mayor preocupación */}
            <div className="space-y-2">
              <Label htmlFor="miedo">¿Cuál es tu mayor preocupación de salud?</Label>
              <Select
                value={cotizanteData.miedo_principal || ''}
                onValueChange={(value) => handleInputChange('miedo_principal', value)}
              >
                <SelectTrigger id="miedo" className="input-elite">
                  <SelectValue placeholder="Selecciona tu preocupación" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cancer">Costo del Cáncer/Enfermedad Catastrófica</SelectItem>
                  <SelectItem value="maternidad">Planificación y gastos de Maternidad</SelectItem>
                  <SelectItem value="cirugia">Cirugías y procedimientos complejos</SelectItem>
                  <SelectItem value="dental">Cobertura dental y ortodoncia</SelectItem>
                  <SelectItem value="otro">Otra preocupación</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Renta imponible */}
            <div className="space-y-2">
              <Label htmlFor="renta">Renta Imponible Mensual (CLP)</Label>
              <Input
                id="renta"
                type="number"
                value={cotizanteData.renta_imponible}
                onChange={(e) => handleInputChange('renta_imponible', parseInt(e.target.value))}
                placeholder="1500000"
                className="input-elite"
              />
            </div>

            {/* Edad */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edad">Edad</Label>
                <Input
                  id="edad"
                  type="number"
                  value={cotizanteData.edad_cotizante}
                  onChange={(e) => handleInputChange('edad_cotizante', parseInt(e.target.value))}
                  min="18"
                  max="100"
                  className="input-elite"
                />
              </div>

              {/* Sexo */}
              <div className="space-y-2">
                <Label htmlFor="sexo">Sexo</Label>
                <Select
                  value={cotizanteData.sexo_cotizante}
                  onValueChange={(value) => handleInputChange('sexo_cotizante', value as 'M' | 'F')}
                >
                  <SelectTrigger id="sexo" className="input-elite">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="M">Masculino</SelectItem>
                    <SelectItem value="F">Femenino</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Cargas familiares */}
            <div className="space-y-2">
              <Label htmlFor="cargas">Cargas Familiares</Label>
              <Input
                id="cargas"
                type="number"
                value={cotizanteData.cargas_familiares}
                onChange={(e) => handleInputChange('cargas_familiares', parseInt(e.target.value))}
                min="0"
                max="10"
                className="input-elite"
              />
            </div>

            {/* Honeypot field */}
            <input type="text" name="hp_id_field" style={{ display: 'none' }} aria-hidden="true" />

            {/* Botón de envío */}
            <Button
              type="submit"
              disabled={loading}
              className="btn-doctor-gold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {VOICE_OF_DOCTOR_PLAN.CALCULATING}
                </>
              ) : (
                'Ver Mi Cobertura y Blindaje'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <Card className="glass-card border-red-500/50">
          <CardContent className="pt-6 flex gap-3">
            <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-crema">Error</p>
              <p className="text-sm text-crema/80">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resultados */}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-gold bg-white/5 p-4 rounded-lg border border-gold/50">
            <CheckCircle2 className="h-5 w-5" />
            <p className="font-semibold">{VOICE_OF_DOCTOR_PLAN.SUCCESS_CALM}</p>
          </div>

          <div className="grid gap-4">
            {results.map((result) => (
              <Card key={result.plan.id} className="glass-card border-gold/30 hover:shadow-2xl transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-gold">{result.plan.nombre}</CardTitle>
                      <CardDescription className="text-crema/70">{result.plan.isapre}</CardDescription>
                    </div>
                    <span className="text-xs bg-gold/20 text-gold px-2 py-1 rounded-full border border-gold/50">
                      Actualizado: {result.plan.fecha_ultima_actualizacion}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-crema">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-crema/70">Costo Total Mensual</p>
                      <p className="text-2xl font-bold text-gold">{result.costoMensualUF.toFixed(2)} UF</p>
                    </div>
                    <div>
                      <p className="text-sm text-crema/70">Adicional a 7% Legal</p>
                      <p className="text-lg font-semibold">{result.cotizacionAdicionalUF.toFixed(2)} UF</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
                    <div>
                      <p className="text-xs text-crema/70">Cobertura Ambulatoria</p>
                      <p className="font-semibold">{result.plan.cobertura_ambulatoria}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-crema/70">Red Preferente</p>
                      <p className="font-semibold text-sm">{result.plan.red_preferente}</p>
                    </div>
                    <div>
                      <p className="text-xs text-crema/70">Copago Anual Est.</p>
                      <p className="font-semibold">${result.copagoEstimadoCLP.toLocaleString('es-CL')}</p>
                    </div>
                  </div>

                  {result.stackingBenefit && result.stackingBenefit > 0 && (
                    <div className="bg-green-500/10 border border-green-500/50 rounded p-3 mt-3">
                      <p className="text-sm font-semibold text-green-400">
                        💚 Beneficio Stacking: {result.stackingBenefit.toFixed(2)} UF
                      </p>
                    </div>
                  )}

                  <Button className="btn-doctor-gold mt-4">Analizar Detalle y Contratar</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CotizadorDoctorPlan;
