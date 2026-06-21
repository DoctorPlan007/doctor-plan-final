import { Phone, Mail, MessageCircle } from 'lucide-react';
import { CONTACTO } from '@/config/site';

export default function ContactBar() {
  return (
    <div className="bg-primary-dark text-white py-3 px-4 shadow-md relative z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm gap-2 md:gap-0">
        <div className="flex items-center gap-4">
          {/* Logo en barra superior para móvil y desktop */}
          <div className="flex items-center gap-2 mr-4">
             <img src="/images/logo-doctorplan-silver.png" alt="Doctor Plan" className="h-20 w-auto object-contain" />
          </div>
          
          <div className="hidden md:flex gap-6">
            <a href={`tel:${CONTACTO.telefono}`} className="flex items-center gap-2 hover:text-accent-cyan transition-colors">
              <Phone className="w-4 h-4" />
              <span>{CONTACTO.telefono}</span>
            </a>
            <a href={`mailto:${CONTACTO.email}`} className="flex items-center gap-2 hover:text-accent-cyan transition-colors">
              <Mail className="w-4 h-4" />
              <span>{CONTACTO.email}</span>
            </a>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <span className="text-blue-200 hidden md:inline">Asesoría experta 24/7</span>
          <a
            href={CONTACTO.whatsapp_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-whatsapp hover-bg-whatsapp-dark px-4 py-1.5 rounded-full transition-colors text-xs font-bold shadow-sm hover:shadow-glow w-full md:w-auto justify-center"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Directo
          </a>
        </div>
      </div>
    </div>
  );
}
