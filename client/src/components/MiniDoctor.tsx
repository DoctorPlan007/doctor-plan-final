import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MiniDoctorProps {
  type: 'greeting' | 'thinking' | 'success' | 'pointing' | 'listening';
  message?: string;
  className?: string;
}

export default function MiniDoctor({ type, message, className = '' }: MiniDoctorProps) {
  const [isVisible, setIsVisible] = useState(true);

  // Efecto de sonido sutil al aparecer (simulado visualmente por ahora)
  useEffect(() => {
    setIsVisible(true);
  }, [type]);

  const variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.8, y: -20 }
  };

  const getImage = () => {
    // Usamos la misma imagen base pero podríamos rotarla o escalarla sutilmente
    // para simular diferentes estados si tuviéramos más assets
    return "/images/1000005484.png";
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={variants}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex items-end gap-2"
          >
            <div className="relative group cursor-pointer">
              <img 
                src={getImage()} 
                alt="Doctor Plan Mini" 
                className={`w-16 h-16 rounded-full border-2 border-white shadow-glow object-cover bg-blue-100
                  ${type === 'thinking' ? 'animate-pulse-soft' : ''}
                  ${type === 'pointing' ? 'animate-bounce' : ''}
                  ${type === 'success' ? 'animate-float' : ''}
                `}
              />
              {/* Efecto de brillo al hover */}
              <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
            
            {message && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white px-4 py-2 rounded-2xl rounded-bl-none shadow-lg border border-blue-100 max-w-[200px]"
              >
                <p className="text-xs font-medium text-primary-dark leading-tight">
                  {message}
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
