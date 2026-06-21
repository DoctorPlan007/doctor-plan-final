import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Configuración de los diálogos con "Psicología de Mentor"
const DIALOGOS_DOCTOR = {
  bienvenida: "Bienvenido. Soy su mentor en salud. No estoy aquí para venderle un plan, sino para blindar su futuro y el de su familia con la verdad que nadie le cuenta.",
  analisis: "Entiendo perfectamente. Analizar su región y su clínica de preferencia es el primer paso para una protección real, sin letra chica.",
  despedida: "He recibido sus datos. Ahora, me dedicaré personalmente a estudiar su situación familiar para entregarle una claridad que no encontrará en otro lugar. Descanse, está en buenas manos."
};

interface DoctorMentorProps {
  paso: 1 | 2 | 3;
  customMessage?: string;
}

export const DoctorMentor: React.FC<DoctorMentorProps> = ({ paso, customMessage }) => {
  const [hablando, setHablando] = useState(false);
  const [mensajeActual, setMensajeActual] = useState(DIALOGOS_DOCTOR.bienvenida);

  // Función para activar la Voz de Hombre Mayor con Experiencia (Doctor Senior)
  const hablar = (texto: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    // Detener cualquier voz previa
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(texto);
    
    // Configuración para voz de hombre adulto, pausada y profesional (Senior)
    utterance.lang = 'es-CL'; // Acento chileno
    utterance.pitch = 0.7;    // Bajamos el tono para que sea profundo y varonil
    utterance.rate = 0.8;     // Lo hacemos más pausado, dándole peso a cada palabra (sabiduría)
    utterance.volume = 1;     // Voz firme y clara

    utterance.onstart = () => setHablando(true);
    utterance.onend = () => setHablando(false);

    window.speechSynthesis.speak(utterance);
  };

  // El Doctor habla automáticamente cuando cambia el paso
  useEffect(() => {
    let texto = DIALOGOS_DOCTOR.bienvenida;
    if (paso === 2) texto = DIALOGOS_DOCTOR.analisis;
    if (paso === 3) texto = DIALOGOS_DOCTOR.despedida;
    
    if (customMessage) {
        texto = customMessage;
    }

    setMensajeActual(texto);
    hablar(texto);
  }, [paso, customMessage]);

  return (
    <div className="flex flex-col items-center p-8 bg-tornasol rounded-3xl shadow-2xl">
      {/* AVATAR CON MOVIMIENTO SINCRONIZADO */}
      <motion.div
        className={`relative w-48 h-48 rounded-full border-4 border-gold/50 shadow-tornasol overflow-hidden transition-all duration-500 ${hablando ? 'scale-110' : 'scale-100'}`}
        animate={hablando ? 'vocalizando' : 'respiracion'}
        variants={{
            respiracion: { scale: [1, 1.03, 1], opacity: [0.9, 1, 0.9] },
            vocalizando: { scale: [1, 1.02, 1.01, 1], y: [0, -2, 1, 0] }
        }}
        transition={{
            respiracion: { duration: 4, ease: "easeInOut", repeat: Infinity },
            vocalizando: { duration: 0.3, ease: "easeInOut", repeat: Infinity }
        }}
      >
        {/* Nota: Se asume que la imagen 'doctor-senior.webp' existe en /public */}
        <img 
          src="/images/1000005899.png" 
          alt="Mentor Médico" 
          className={`w-full h-full object-cover`} 
        />
        {/* Halo de luz tornasolada cuando habla */}
        {hablando && <div className="absolute inset-0 bg-gold/10 animate-pulse"></div>}
      </motion.div>
      
      {/* TEXTO VISUAL (SUBTÍTULOS AMIGABLES) */}
      <div className="mt-6 glass-bubble-doctor max-w-lg">
        <p className="text-xl italic text-crema text-center leading-relaxed px-8">
          {mensajeActual}
        </p>
      </div>
    </div>
  );
};

export default DoctorMentor;
