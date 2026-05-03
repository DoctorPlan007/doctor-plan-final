// ====================================================================
// PROTOCOLO DE VOZ Y EMOCIÓN: EL ROSTRO HUMANO DE DOCTOR PLAN
// Propósito: Estandarizar la voz, mensajes de calma y el estado reactivo.
// ====================================================================

import { useState } from 'react';

/**
 * 📢 TEXTOS DE VOZ ESTANDARIZADA (La ética y calidez en el código)
 * Se usa para inyectar emociones en mensajes de ayuda, error y éxito.
 */
export const VOICE_OF_DOCTOR_PLAN = {
  // Mensaje de bienvenida inicial (Calma)
  WELCOME: "¡Hola! Estoy aquí para ser tu escudo. Comencemos a analizar tus necesidades con calma.",

  // Mensaje de guía cuando el usuario se detiene en un formulario sensible (Ayuda)
  GUIDANCE_RISK: (fieldName: string) =>
    `Veo que estás mirando "${fieldName}". No te preocupes, hablemos de tu miedo. Queremos protegerte, no juzgarte.`,

  // Mensaje de éxito tras un cálculo (Paz y Profesionalismo)
  SUCCESS_CALM: "Cálculo completo. Los resultados están listos. Te mostraré cómo superar los topes legales. La verdad te da poder.",

  // Mensaje de error (Empatía ante fallos)
  ERROR_EMPATHY: "Hemos encontrado un pequeño obstáculo técnico. Por favor, mantén la calma; estamos protegiendo tu información. Intenta en un momento.",

  // Mensaje de cálculo en progreso
  CALCULATING: "Analizando tus miedos legales y financieros... Por favor, dame un momento.",

  // Mensaje de alivio
  RELIEF: "¡Listo! Tu escudo está completo. Aquí están las soluciones que te protegen.",

  // Mensaje de atención
  ATTENTION: "Entiendo tu preocupación. Estamos aquí para ayudarte.",
};

/**
 * 👨‍⚕️ ESTADO REACTIVO DEL AVATAR (Para animaciones y micro-interacciones)
 * Define cómo reacciona el Avatar del Doctor Plan.
 */
export type AvatarState = 'Idle' | 'Guiding' | 'Calculating' | 'Relief' | 'Attention';

/**
 * 🎭 Hook para manejar el estado del Avatar
 * Proporciona métodos para cambiar el estado reactivamente
 */
export function useAvatarState() {
  const [state, setState] = useState<AvatarState>('Idle');

  const setAttention = () => setState('Attention');
  const setCalculating = () => setState('Calculating');
  const setRelief = () => setState('Relief');
  const setGuiding = () => setState('Guiding');
  const setIdle = () => setState('Idle');

  return {
    state,
    setState,
    setAttention,
    setCalculating,
    setRelief,
    setGuiding,
    setIdle,
  };
}

/**
 * 🎨 Mapeo de estados a mensajes y estilos visuales
 */
export const AVATAR_STATE_CONFIG: Record<AvatarState, { message: string; color: string; icon: string }> = {
  Idle: {
    message: VOICE_OF_DOCTOR_PLAN.WELCOME,
    color: 'bg-blue-50',
    icon: '👨‍⚕️',
  },
  Guiding: {
    message: VOICE_OF_DOCTOR_PLAN.GUIDANCE_RISK('tu salud'),
    color: 'bg-amber-50',
    icon: '👆',
  },
  Calculating: {
    message: VOICE_OF_DOCTOR_PLAN.CALCULATING,
    color: 'bg-purple-50',
    icon: '⚙️',
  },
  Relief: {
    message: VOICE_OF_DOCTOR_PLAN.RELIEF,
    color: 'bg-green-50',
    icon: '✅',
  },
  Attention: {
    message: VOICE_OF_DOCTOR_PLAN.ATTENTION,
    color: 'bg-red-50',
    icon: '⚠️',
  },
};
