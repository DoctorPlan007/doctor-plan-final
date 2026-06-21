import { ChevronRight, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACTO } from '@/config/site';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-blue-100 py-16 px-4 border-t border-blue-800 relative overflow-hidden">
      {/* Fondo sutil */}
      <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-5"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/logo-doctorplan-silver.png" alt="Doctor Plan Logo" className="h-32 w-auto object-contain" />
            </div>
            <p className="text-sm leading-relaxed mb-6 text-blue-200">
              Tu plataforma de confianza para encontrar el mejor plan de salud en Chile. Asesoría experta, transparente y gratuita.
            </p>
            <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-accent-cyan" />
                    <a href={`tel:${CONTACTO.telefono}`} className="hover:text-white transition-colors">{CONTACTO.telefono}</a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-accent-cyan" />
                    <a href={`mailto:${CONTACTO.email}`} className="hover:text-white transition-colors">{CONTACTO.email}</a>
                </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg border-b border-blue-700 pb-2 inline-block">Isapres</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Colmena</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Banmédica</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Cruz Blanca</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Consalud</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Nueva Masvida</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg border-b border-blue-700 pb-2 inline-block">Información</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Blog de Salud</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg border-b border-blue-700 pb-2 inline-block">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Términos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Política de Privacidad</a></li>
              <li><a href="https://www.supersalud.gob.cl" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3 text-accent-cyan" /> Superintendencia de Salud</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-sm flex flex-col md:flex-row justify-between items-center gap-4 text-blue-300">
          <p>&copy; {new Date().getFullYear()} Doctor Plan. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">Expertos en Salud <Shield className="w-3 h-3" /></p>
        </div>
      </div>
    </footer>
  );
}

import { Shield } from 'lucide-react';
