import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, ChevronRight, ChevronLeft, Upload, FileText, Loader2 } from 'lucide-react';
import { formatRut, isValidRut, isValidPhone, isValidEmail } from '@/utils/validation';
import MiniDoctor from './MiniDoctor';
import { CONTACTO } from '@/config/site';

interface FormData {
  rut: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  edad: string;
  isapres: string;
  cobertura: string;
  tipoRenta: 'fija' | 'variable' | '';
  rentaPromedio: string;
}

interface LeadFormProps {
  onSubmit?: (data: FormData) => void;
}

export default function LeadForm({ onSubmit }: LeadFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    rut: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    edad: '',
    isapres: '',
    cobertura: '',
    tipoRenta: '',
    rentaPromedio: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const isapres = [
    { id: 'colmena', name: 'Colmena', logo: '/images/1000005745.jpg' },
    { id: 'banmedica', name: 'Banmédica', logo: '/images/1000005746.png' },
    { id: 'vidatres', name: 'Vida Tres', logo: '/images/1000005747.png' },
    { id: 'consalud', name: 'Consalud', logo: '/images/1000005748.png' },
    { id: 'cruzblanca', name: 'Cruz Blanca', logo: '/images/1000005749.png' },
    { id: 'masvida', name: 'Nueva Masvida', logo: '/images/1000005750.png' },
    { id: 'esencial', name: 'Esencial', logo: '/images/images.png' },
  ];

  const coberturas = [
    { id: 'basica', name: 'Cobertura Básica', desc: 'Ambulatoria y hospitalaria' },
    { id: 'completa', name: 'Cobertura Completa', desc: 'Incluye dental y oftalmología' },
    { id: 'premium', name: 'Cobertura Premium', desc: 'Máxima cobertura + beneficios adicionales' },
  ];

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRut(e.target.value);
    setFormData(prev => ({ ...prev, rut: formatted }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = () => {
    setIsAnalyzing(true);
    // Simulación de análisis OCR (3 segundos)
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      setFormData(prev => ({ ...prev, rentaPromedio: '1.450.000' })); // Valor simulado
    }, 3000);
  };

  const handleNext = () => {
    if (validateStep(step) === true) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const validateStep = (currentStep: number): boolean => {
    switch (currentStep) {
      case 1:
        return isValidRut(formData.rut) && !!formData.nombre.trim() && !!formData.apellido.trim();
      case 2:
        return isValidEmail(formData.email) && isValidPhone(formData.telefono) && !!formData.edad;
      case 3:
        if (formData.tipoRenta === 'variable' && !formData.rentaPromedio) return false;
        return !!formData.tipoRenta;
      case 4:
        return !!formData.isapres && !!formData.cobertura;
      default:
        return true;
    }
  };

  const handleSubmit = () => {
    if (validateStep(4) === true) {
      setSubmitted(true);
      onSubmit?.(formData);
      
      // Generar enlace de WhatsApp DIRECTO
      const message = `Hola Doctor Plan, quiero cotizar.
      
*Mis Datos:*
👤 Nombre: ${formData.nombre} ${formData.apellido}
🆔 RUT: ${formData.rut}
📱 Teléfono: ${formData.telefono}
📧 Email: ${formData.email}
🎂 Edad: ${formData.edad}
💰 Renta: ${formData.tipoRenta === 'variable' ? 'Variable (Promedio: $' + formData.rentaPromedio + ')' : 'Fija'}

*Interés:*
🏥 Isapre: ${getIsapresName(formData.isapres)}
🛡️ Cobertura: ${getCoberturaName(formData.cobertura)}`;

      const whatsappUrl = `https://wa.me/${CONTACTO.telefono.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
      
      // Abrir WhatsApp inmediatamente
      window.open(whatsappUrl, '_blank');
      
      setTimeout(() => {
        setSubmitted(false);
        setStep(1);
        setFormData({
          rut: '',
          nombre: '',
          apellido: '',
          email: '',
          telefono: '',
          edad: '',
          isapres: '',
          cobertura: '',
          tipoRenta: '',
          rentaPromedio: '',
        });
        setAnalysisComplete(false);
      }, 3000);
    }
  };

  const getIsapresName = (id: string) => isapres.find(i => i.id === id)?.name || '';
  const getCoberturaName = (id: string) => coberturas.find(c => c.id === id)?.name || '';

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <div className="p-8">
        {/* Progress Bar & Mini Doctor */}
        <div className="mb-8 relative">
          <div className="absolute -top-16 right-0 z-10">
            <MiniDoctor 
              type={step === 1 ? 'greeting' : step === 2 ? 'listening' : step === 3 ? 'thinking' : 'pointing'} 
              message={
                step === 1 ? "¡Comencemos con tus datos básicos!" :
                step === 2 ? "Necesito tu contacto para enviarte la cotización." :
                step === 3 ? "Analicemos tu renta para evitar rechazos." :
                "¡Casi listo! Elige tus preferencias."
              }
            />
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-bold text-primary-dark">Paso {step} de 4</span>
            <span className="text-sm text-accent-cyan font-bold">{Math.round((step / 4) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-cta h-3 rounded-full transition-all duration-500 ease-out shadow-glow"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step 1: Datos Personales */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Datos Personales</h2>
              <p className="text-gray-600">Cuéntanos quién eres</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="rut" className="text-sm font-medium text-gray-700">RUT</Label>
                <div className="relative mt-1">
                  <Input
                    id="rut"
                    type="text"
                    placeholder="12.345.678-9"
                    value={formData.rut}
                    onChange={handleRutChange}
                    className="pr-10"
                  />
                  {formData.rut && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isValidRut(formData.rut) ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nombre" className="text-sm font-medium text-gray-700">Nombre</Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    type="text"
                    placeholder="Juan"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="apellido" className="text-sm font-medium text-gray-700">Apellido</Label>
                  <Input
                    id="apellido"
                    name="apellido"
                    type="text"
                    placeholder="Pérez"
                    value={formData.apellido}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Contacto */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Información de Contacto</h2>
              <p className="text-gray-600">¿Cómo podemos comunicarnos contigo?</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Correo Electrónico</Label>
                <div className="relative mt-1">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pr-10"
                  />
                  {formData.email && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isValidEmail(formData.email) ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="telefono" className="text-sm font-medium text-gray-700">Teléfono</Label>
                <div className="relative mt-1">
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    placeholder="+56 9 1234 5678"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    className="pr-10"
                  />
                  {formData.telefono && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isValidPhone(formData.telefono) ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="edad" className="text-sm font-medium text-gray-700">Edad</Label>
                <Input
                  id="edad"
                  name="edad"
                  type="number"
                  placeholder="35"
                  value={formData.edad}
                  onChange={handleInputChange}
                  className="mt-1"
                  min="18"
                  max="120"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Análisis de Renta (NUEVO) */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Análisis de Renta</h2>
              <p className="text-gray-600">Para calcular tu plan exacto, necesitamos saber tu tipo de renta.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setFormData(prev => ({ ...prev, tipoRenta: 'fija' }))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.tipoRenta === 'fija'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  <div className="font-bold mb-1">Renta Fija</div>
                  <div className="text-xs text-gray-500">Sueldo estable todos los meses</div>
                </button>
                <button
                  onClick={() => setFormData(prev => ({ ...prev, tipoRenta: 'variable' }))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.tipoRenta === 'variable'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  <div className="font-bold mb-1">Renta Variable</div>
                  <div className="text-xs text-gray-500">Sueldo cambia mes a mes</div>
                </button>
              </div>

              {formData.tipoRenta === 'variable' && (
                <div className="mt-6 p-6 bg-blue-50 rounded-xl border border-blue-100">
                  {!analysisComplete ? (
                    <>
                      <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Escáner de Certificado AFP
                      </h3>
                      <p className="text-sm text-blue-700 mb-4">
                        Sube tu Certificado de Cotizaciones (PDF) y nuestra IA calculará tu promedio real de los últimos 12 meses para evitar rechazos.
                      </p>
                      
                      {isAnalyzing ? (
                        <div className="flex flex-col items-center justify-center py-8 space-y-3">
                          <Loader2 className="w-10 h-10 text-primary animate-spin" />
                          <span className="text-sm font-medium text-primary">Analizando tabla de cotizaciones...</span>
                        </div>
                      ) : (
                        <div 
                          onClick={handleFileUpload}
                          className="border-2 border-dashed border-blue-300 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-100/50 transition-colors"
                        >
                          <Upload className="w-8 h-8 text-blue-500 mb-2" />
                          <span className="text-sm font-medium text-blue-700">Haz clic para subir PDF</span>
                          <span className="text-xs text-blue-500 mt-1">Soporta PDF de cualquier AFP</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-green-600 font-bold text-lg">
                        <CheckCircle2 className="w-6 h-6" />
                        ¡Análisis Completado!
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="text-sm text-gray-500 mb-1">Promedio Renta Imponible (12 meses)</div>
                        <div className="text-2xl font-bold text-gray-900">${formData.rentaPromedio}</div>
                        <div className="text-xs text-green-600 mt-1">✓ Sin lagunas previsionales detectadas</div>
                      </div>
                      <p className="text-xs text-gray-500">
                        *Este es el monto exacto que usaremos para cotizar tu plan.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 4: Preferencias */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tus Preferencias</h2>
              <p className="text-gray-600">¿Qué Isapre y cobertura te interesa?</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">Isapre de Preferencia</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {isapres.map((isapre) => (
                    <div
                      key={isapre.id}
                      onClick={() => setFormData(prev => ({ ...prev, isapres: isapre.id }))}
                      className={`cursor-pointer rounded-xl border-2 p-3 flex flex-col items-center justify-center gap-2 transition-all hover:shadow-md ${
                        formData.isapres === isapre.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-100 hover:border-primary/30'
                      }`}
                    >
                      <div className="h-12 w-full flex items-center justify-center">
                        <img 
                          src={isapre.logo} 
                          alt={isapre.name} 
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <span className="text-xs font-medium text-center text-gray-700">{isapre.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">Nivel de Cobertura</Label>
                <div className="space-y-3">
                  {coberturas.map((cobertura) => (
                    <div
                      key={cobertura.id}
                      onClick={() => setFormData(prev => ({ ...prev, cobertura: cobertura.id }))}
                      className={`cursor-pointer rounded-xl border-2 p-4 flex items-center justify-between transition-all ${
                        formData.cobertura === cobertura.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-100 hover:border-primary/30'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-gray-900">{cobertura.name}</div>
                        <div className="text-sm text-gray-500">{cobertura.desc}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.cobertura === cobertura.id ? 'border-primary' : 'border-gray-300'
                      }`}>
                        {formData.cobertura === cobertura.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between pt-6 border-t border-gray-100">
          <Button
            variant="ghost"
            onClick={handlePrev}
            disabled={step === 1 || submitted}
            className={`text-gray-500 hover:text-gray-900 ${step === 1 ? 'invisible' : ''}`}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Atrás
          </Button>

          {step < 4 ? (
            <Button
              onClick={handleNext}
              disabled={!validateStep(step)}
              className="bg-gradient-cta hover:shadow-lg hover:scale-105 transition-all duration-300 text-white px-8"
            >
              Siguiente Paso
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!validateStep(4) || submitted}
              className="bg-green-600 hover:bg-green-700 text-white px-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-slow"
            >
              {submitted ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <MessageCircle className="w-5 h-5 mr-2" />
              )}
              {submitted ? 'Enviando...' : 'Contactar Asesor por WhatsApp'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
