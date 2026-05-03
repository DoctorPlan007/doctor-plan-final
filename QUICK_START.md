# Doctor Plan: Guía de Inicio Rápido

## ⚡ Instalación y Ejecución

```bash
# 1. Instalar dependencias
pnpm install

# 2. Configurar variables de entorno
cp .env.example .env.local

# 3. Ejecutar en desarrollo
pnpm dev

# 4. Acceder a cotizador
# http://localhost:5173/cotizador
```

---

## 📦 Archivos Creados

### Protocolos (3 módulos principales)
- `client/src/protocols/VoiceAndEmotion.ts` - Avatar empático
- `client/src/protocols/SecurityAndBlindage.ts` - Blindaje de lógica
- `client/src/protocols/PerformanceAndStorage.ts` - Rendimiento y persistencia

### Componentes
- `client/src/components/AvatarDoctorPlan.tsx` - Avatar reactivo
- `client/src/components/CotizadorDoctorPlan.tsx` - Formulario integrado

### Servicios y Tipos
- `client/src/services/api/IsapreAPI.ts` - Lógica de cálculo
- `client/src/types/isapre.ts` - Tipos TypeScript

### Página
- `client/src/pages/Cotizador.tsx` - Página con metadatos SEO

---

## 🔧 Integración en Componentes Existentes

### Usar el Cotizador en Home
```typescript
import CotizadorDoctorPlan from '@/components/CotizadorDoctorPlan';

export default function Home() {
  return (
    <div>
      <CotizadorDoctorPlan />
    </div>
  );
}
```

### Usar el Avatar en Cualquier Componente
```typescript
import { useAvatarState } from '@/protocols/VoiceAndEmotion';
import { AvatarDoctorPlan } from '@/components/AvatarDoctorPlan';

export function MyComponent() {
  const { state, setCalculating, setRelief } = useAvatarState();

  return (
    <>
      <AvatarDoctorPlan state={state} />
      <button onClick={() => setCalculating()}>Calcular</button>
    </>
  );
}
```

---

## 🔐 Variables de Entorno

```env
VITE_API_URL=https://api.doctorplan.cl/v1/secure-engine
VITE_APP_NAME=Doctor Plan
VITE_APP_DESCRIPTION=El único sistema que combina el análisis predictivo...
```

---

## 📊 Estructura de Datos

### Cotizante
```typescript
{
  renta_imponible: 1500000,
  region: 'Metropolitana',
  edad_cotizante: 35,
  sexo_cotizante: 'F',
  cargas_familiares: 1,
  miedo_principal: 'cancer'
}
```

### Resultado
```typescript
{
  plan: { /* IPlanIsapre */ },
  costoMensualUF: 5.5,
  cotizacionAdicionalUF: 0.8,
  copagoEstimadoCLP: 110000,
  stackingBenefit: 2.3
}
```

---

## 🚀 Próximos Pasos

1. **Backend**: Implementar `/calculate-risk-stacking` en servidor blindado
2. **Datos**: Conectar API de UF y factores legales reales
3. **Diseño**: Crear animaciones SVG del Avatar
4. **Testing**: Pruebas de seguridad y rendimiento
5. **Despliegue**: Configurar CI/CD y dominio

---

## 📚 Documentación Completa

Ver `DOCTOR_PLAN_PROTOCOLS.md` para detalles técnicos de cada protocolo.
