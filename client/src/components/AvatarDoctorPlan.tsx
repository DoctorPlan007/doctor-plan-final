// ====================================================================
// COMPONENTE DEL AVATAR DOCTOR PLAN
// Propósito: Renderizar el personaje empático con animaciones reactivas
// ====================================================================

import React from 'react';
import { AvatarState, AVATAR_STATE_CONFIG, VOICE_OF_DOCTOR_PLAN } from '@/protocols/VoiceAndEmotion';
import { motion } from 'framer-motion';

interface AvatarDoctorPlanProps {
  state: AvatarState;
  customMessage?: string;
}

/**
 * 👨‍⚕️ Componente del Avatar Doctor Plan
 * Renderiza el personaje con animaciones según el estado
 */
export const AvatarDoctorPlan: React.FC<AvatarDoctorPlanProps> = ({
  state,
  customMessage,
}) => {
  const config = AVATAR_STATE_CONFIG[state];
  const message = customMessage || config.message;

  return (
    <motion.div
      className={`avatar-container ${config.color} rounded-lg p-6 shadow-lg border border-gray-200`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 🎭 Sección del Avatar */}
      <div className="flex items-center gap-4 mb-4">
        {/* Icono del estado */}
        <motion.div
          className="text-5xl"
          animate={{
            scale: state === 'Calculating' ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: state === 'Calculating' ? 1.5 : 0.3,
            repeat: state === 'Calculating' ? Infinity : 0,
          }}
        >
          {config.icon}
        </motion.div>

        {/* Información del estado */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">Doctor Plan</h3>
          <p className="text-sm text-gray-600 capitalize">{state}</p>
        </div>
      </div>

      {/* 💬 Burbuja de mensaje */}
      <motion.div
        className="bg-white rounded-lg p-4 border-l-4 border-blue-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <p className="text-gray-800 text-sm leading-relaxed">{message}</p>
      </motion.div>

      {/* 🎯 Indicador de estado */}
      <div className="mt-4 flex gap-2">
        {(['Idle', 'Guiding', 'Calculating', 'Relief', 'Attention'] as AvatarState[]).map(
          (s) => (
            <motion.div
              key={s}
              className={`h-2 flex-1 rounded-full ${
                s === state ? 'bg-blue-500' : 'bg-gray-300'
              }`}
              animate={{
                opacity: s === state ? 1 : 0.5,
              }}
            />
          )
        )}
      </div>
    </motion.div>
  );
};

/**
 * 🎨 Variante compacta del Avatar (para sidebars)
 */
export const AvatarDoctorPlanCompact: React.FC<AvatarDoctorPlanProps> = ({
  state,
  customMessage,
}) => {
  const config = AVATAR_STATE_CONFIG[state];
  const message = customMessage || config.message;

  return (
    <motion.div
      className={`avatar-compact ${config.color} rounded-lg p-3 shadow-md`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-2">
        <motion.span
          className="text-3xl"
          animate={{
            scale: state === 'Calculating' ? [1, 1.05, 1] : 1,
          }}
          transition={{
            duration: state === 'Calculating' ? 1.5 : 0.3,
            repeat: state === 'Calculating' ? Infinity : 0,
          }}
        >
          {config.icon}
        </motion.span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-900 truncate">{message}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default AvatarDoctorPlan;
