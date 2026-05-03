# Doctor Plan: Protocolos de Operación, Blindaje y Rendimiento

## 📋 Descripción General

Doctor Plan es una plataforma de asesoría legal y financiera en salud que combina:

1. **Protocolo de Voz y Emoción**: Avatar empático que guía al usuario con calma
2. **Protocolo de Blindaje**: Lógica propietaria protegida en servidor blindado
3. **Protocolo de Rendimiento**: Máxima velocidad (CWV) y retención de usuario

---

## 🎯 Regla de Oro de Incopiabilidad

**TODO** lo relacionado con precios, factores de riesgo y el Algoritmo de Stacking debe residir en el **SERVIDOR BLINDADO (Serverless/API Privada)**. El Front-end solo es una capa de presentación empática.

---

## 📁 Estructura de Carpetas

```
doctor-plan/
├── client/src/
│   ├── protocols/
│   │   ├── VoiceAndEmotion.ts       # Protocolo 1: Voz y emoción
│   │   ├── SecurityAndBlindage.ts   # Protocolo 2: Blindaje
│   │   └── PerformanceAndStorage.ts # Protocolo 3: Rendimiento
│   ├── components/
│   │   ├── AvatarDoctorPlan.tsx     # Avatar reactivo
│   │   └── CotizadorDoctorPlan.tsx  # Cotizador integrado
│   ├── services/api/
│   │   └── IsapreAPI.ts             # Servicios de datos
│   ├── types/
│   │   └── isapre.ts                # Tipos TypeScript
│   ├── pages/
│   │   └── Cotizador.tsx            # Página con SEO
│   └── App.tsx                      # Router integrado
└── server/
    └── index.ts                     # Backend blindado
```

---

## 🔐 Protocolo 1: Voz y Emoción

### Ubicación
`client/src/protocols/VoiceAndEmotion.ts`

### Características
- **VOICE_OF_DOCTOR_PLAN**: Textos estandarizados con empatía
- **useAvatarState()**: Hook para manejar estados reactivos
- **AvatarState**: Estados (Idle, Guiding, Calculating, Relief, Attention)
- **AVATAR_STATE_CONFIG**: Mapeo de estados a mensajes y estilos

### Uso en Componentes
```typescript
import { useAvatarState, VOICE_OF_DOCTOR_PLAN } from '@/protocols/VoiceAndEmotion';
import { AvatarDoctorPlan } from '@/components/AvatarDoctorPlan';

const { state, setCalculating, setRelief } = useAvatarState();

// Cambiar estado según acción
setCalculating(); // Muestra "Analizando..."
setRelief();      // Muestra "¡Listo!"
```

---

## 🛡️ Protocolo 2: Blindaje y Seguridad

### Ubicación
`client/src/protocols/SecurityAndBlindage.ts`

### Características
- **fetchProtectedCalculation()**: Envía datos al servidor blindado
- **generateSessionToken()**: Crea tokens únicos por sesión
- **initializeHoneypot()**: Anti-scraping activo
- **logSecurityEvent()**: Registro de eventos de seguridad
- **validateSensitiveData()**: Validación de datos sensibles

### Configuración
```typescript
export const SECURITY_CONFIG = {
  PRIVATE_API_URL: 'https://api.doctorplan.cl/v1/secure-engine',
  SESSION_TOKEN_HEADER: 'X-Session-Token',
  HONEYPOT_FIELD_NAME: 'hp_id_field',
  ANTI_SCRAPING_ENABLED: true,
  REQUEST_TIMEOUT_MS: 30000,
};
```

### Uso
```typescript
import { fetchProtectedCalculation, initializeHoneypot } from '@/protocols/SecurityAndBlindage';

// En formulario
initializeHoneypot(formRef);

// Enviar cálculo al servidor
const result = await fetchProtectedCalculation(userData);
```

---

## ⚡ Protocolo 3: Rendimiento y Almacenamiento

### Ubicación
`client/src/protocols/PerformanceAndStorage.ts`

### Características
- **initializeCriticalAssets()**: Precarga de assets críticos (LCP)
- **saveSessionData()**: Guarda progreso en localStorage
- **loadSessionData()**: Carga datos previos
- **monitorCoreWebVitals()**: Monitorea LCP, FID, CLS

### Uso
```typescript
import { 
  initializeCriticalAssets, 
  saveSessionData, 
  loadSessionData,
  monitorCoreWebVitals 
} from '@/protocols/PerformanceAndStorage';

// En useEffect
useEffect(() => {
  initializeCriticalAssets();
  monitorCoreWebVitals();
}, []);

// Guardar datos
saveSessionData(cotizanteData);

// Cargar datos previos
const saved = loadSessionData();
```

---

## 📊 Tipos de Datos

### IPlanIsapre
```typescript
interface IPlanIsapre {
  id: string;
  isapre: 'Colmena' | 'Banmedica' | 'Consalud' | 'NuevaMasvida' | 'CruzBlanca';
  nombre: string;
  UF_base: number;
  cobertura_ambulatoria: number; // %
  tope_anual_UF: number;
  incluye_caec: boolean;
  red_preferente: string;
  fecha_ultima_actualizacion: string;
}
```

### ICotizanteData
```typescript
interface ICotizanteData {
  renta_imponible: number;
  region: string;
  edad_cotizante: number;
  sexo_cotizante: 'M' | 'F';
  cargas_familiares: number;
  miedo_principal?: string; // Campo emocional
}
```

### ICalculatedResult
```typescript
interface ICalculatedResult {
  plan: IPlanIsapre;
  costoMensualUF: number;
  cotizacionAdicionalUF: number;
  copagoEstimadoCLP: number;
  stackingBenefit?: number;
}
```

---

## 🔄 Flujo de Datos

```
Usuario → Formulario (CotizadorDoctorPlan)
  ↓
Avatar reacciona (VoiceAndEmotion)
  ↓
Datos guardados localmente (PerformanceAndStorage)
  ↓
Honeypot inicializado (SecurityAndBlindage)
  ↓
Envío al servidor blindado (fetchProtectedCalculation)
  ↓
Cálculo en backend (IsapreAPI)
  ↓
Resultados mostrados con éxito
```

---

## 🚀 Rutas Disponibles

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | Home | Página principal |
| `/cotizador` | Cotizador | Cotizador de planes Isapre |
| `/blog` | Blog | Blog de artículos |
| `/blog/:id` | BlogPost | Artículo individual |

---

## 📈 Monitoreo y Mantenimiento

### Velocidad (CWV)
- Monitorear LCP: si sube de 2.5s, optimizar animaciones y Avatar SVG
- Usar lazy loading para imágenes no críticas

### Incopiabilidad (Técnico)
- Revisar diariamente logs del API Gateway por intentos de scraping
- Bloquear IPs recurrentes

### Flexibilidad Legal
- Actualizar Tabla de Factores Legales en base de datos del servidor
- Cambios de primas de seguros complementarios

### Interacción
- Asegurar tono empático en VOICE_OF_DOCTOR_PLAN
- Evitar lenguaje de alarma o venta agresiva

---

## 🎯 Garantía de Éxito

La excelencia se logra a través de la **cohesión entre la Calidez del Avatar** y la **Precisión del Algoritmo Blindado**. La página será la mejor porque ofrece una **solución** (el Stacking) a un **miedo** (los topes) que nadie más se atreve a tocar.

---

## 📞 Contacto y Soporte

Para cambios en la lógica de cálculo o actualizaciones legales, contactar al equipo de backend.

Para mejoras en UX o animaciones, revisar `VoiceAndEmotion.ts` y `AvatarDoctorPlan.tsx`.
