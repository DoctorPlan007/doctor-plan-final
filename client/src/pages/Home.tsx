import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Shield, Clock, Users, ArrowRight, Search } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import SuccessStories from '@/components/SuccessStories';
import ContactBar from '@/components/ContactBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import MiniDoctor from '@/components/MiniDoctor';
import { CONTACTO } from '@/config/site';

const isapres = [
  { id: 'colmena', name: 'Colmena', logo: '/images/1000005745.jpg' },
  { id: 'banmedica', name: 'Banmédica', logo: '/images/1000005746.png' },
  { id: 'vidatres', name: 'Vida Tres', logo: '/images/1000005747.png' },
  { id: 'consalud', name: 'Consalud', logo: '/images/1000005748.png' },
  { id: 'cruzblanca', name: 'Cruz Blanca', logo: '/images/1000005749.png' },
  { id: 'masvida', name: 'Nueva Masvida', logo: '/images/1000005750.png' },
  { id: 'esencial', name: 'Esencial', logo: '/images/images.png' },
];

const allResources = [
  {
    title: 'Guía Completa de Isapres',
    description: 'Cómo funcionan las Isapres y cómo elegir la mejor.',
    image: '/images/resource-guide.jpg',
    link: 'https://www.supersalud.gob.cl/consultas/667/w3-propertyvalue-6265.html'
  },
  {
    title: 'Comparativa Fonasa vs Isapre',
    description: 'Diferencias clave y ventajas de cada sistema.',
    image: '/images/resource-comparison.png',
    link: 'https://www.chileatiende.gob.cl/fichas/2369-afiliacion-a-fonasa'
  },
  {
    title: 'Preguntas Frecuentes',
    description: 'Respuestas a dudas comunes sobre planes y coberturas.',
    image: '/images/resource-faq.png',
    link: '#'
  },
  {
    title: 'Ges y CAEC',
    description: 'Entiende las garantías explícitas y cobertura catastrófica.',
    image: '/images/resource-guide.jpg',
    link: 'https://www.supersalud.gob.cl/difusion/665/w3-article-546.html'
  },
];

const benefits = [
  {
    icon: <Heart className="w-8 h-8 text-red-500" />,
    title: 'Cobertura Integral',
    description: 'Planes para todas tus necesidades.',
  },
  {
    icon: <Shield className="w-8 h-8 text-blue-500" />,
    title: 'Protección Total',
    description: 'Red de clínicas de alta calidad.',
  },
  {
    icon: <Clock className="w-8 h-8 text-green-500" />,
    title: 'Atención 24/7',
    description: 'Soporte médico siempre disponible.',
  },
  {
    icon: <Users className="w-8 h-8 text-purple-500" />,
    title: 'Asesoría Experta',
    description: 'Te ayudamos a elegir sin costo.',
  },
];

export default function Home() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % isapres.length);
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + isapres.length) % isapres.length);
  };

  const filteredResources = allResources.filter(resource => 
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      <ContactBar />
      
      {/* Hero Section */}
      <section className="relative bg-primary-dark text-white py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 opacity-90"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="animate-in slide-in-from-left duration-700">
              <div className="mb-4 inline-block">
                <MiniDoctor type="greeting" message="¡Hola! Soy Doctor Plan." />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Tu Salud Merece <br/>
                <span className="text-accent-cyan">El Mejor Plan</span>
              </h1>
              <p className="text-lg text-blue-100 mb-6 font-light leading-relaxed">
                Cotiza y compara las mejores Isapres de Chile en minutos. Asesoría 100% gratuita.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-primary-dark hover:bg-blue-50 font-bold px-6 py-5 text-base shadow-glow hover:shadow-xl transition-all transform hover:-translate-y-1 border-none"
                >
                  Cotizar Ahora
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white border-2 border-accent-cyan hover:bg-accent-cyan/10 font-bold px-6 py-5 text-base"
                >
                  Ver Beneficios
                </Button>
              </div>
            </div>
            <div className="flex justify-center animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative">
                <div className="absolute inset-0 bg-accent-cyan blur-3xl opacity-20 rounded-full animate-pulse-soft"></div>
                <img
                  src="/images/1000005484.png"
                  alt="Doctor Plan"
                  className="w-80 h-auto drop-shadow-2xl relative z-10 animate-float animate-subtle-bounce"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Isapres Carousel */}
      <section className="py-10 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-6 text-gray-900">
            Isapres <span className="text-tornasol">Asociadas</span>
          </h2>

          <div className="relative">
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prevSlide}
                className="absolute left-0 z-10 p-2 bg-white text-blue-600 rounded-full shadow-md hover:bg-blue-50 transition-colors border border-gray-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex justify-center gap-6 overflow-hidden px-12 w-full flex-wrap md:flex-nowrap">
                {isapres.map((isapre, index) => (
                  <div
                    key={isapre.id}
                    className={`transition-all duration-500 transform ${
                      index === carouselIndex ? 'scale-105 opacity-100 z-10' : 'scale-95 opacity-60 grayscale hover:grayscale-0'
                    }`}
                  >
                    <div className="bg-white p-2 rounded-lg shadow-sm h-16 w-28 flex items-center justify-center border border-gray-100 hover:shadow-md transition-shadow">
                      <img
                        src={isapre.logo}
                        alt={isapre.name}
                        className="h-8 object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="absolute right-0 z-10 p-2 bg-white text-blue-600 rounded-full shadow-md hover:bg-blue-50 transition-colors border border-gray-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">¿Por Qué Elegirnos?</h2>
            <div className="w-12 h-1 bg-tornasol mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-5 bg-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                <div className="flex justify-center mb-3 p-3 bg-blue-50 rounded-full w-14 h-14 mx-auto group-hover:bg-tornasol transition-colors duration-500">
                  <div className="text-blue-600 group-hover:text-white transition-colors duration-500 flex items-center justify-center">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section id="lead-form" className="py-12 px-4 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/pattern.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary-dark mb-2">
              Cotización <span className="text-accent-cyan">Personalizada</span>
            </h2>
            <p className="text-gray-600 text-sm">
              Completa tus datos y recibe las mejores opciones.
            </p>
          </div>

          <LeadForm />
        </div>
      </section>

      {/* Success Stories Section */}
      <SuccessStories />

      {/* Resources Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Centro de Recursos</h2>
              <p className="text-gray-600 text-sm">Información útil para tu decisión.</p>
            </div>
            
            {/* Buscador de Recursos */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                type="text" 
                placeholder="Buscar artículos..." 
                className="pl-9 bg-white border-gray-200 focus:border-accent-cyan focus:ring-accent-cyan"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredResources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.link}
                  target={resource.link.startsWith('http') ? '_blank' : '_self'}
                  rel={resource.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group flex flex-col h-full overflow-hidden"
                >
                  <div className="h-28 mb-3 overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center relative">
                      <img src={resource.image} alt={resource.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{resource.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed mb-3 flex-grow">{resource.description}</p>
                  <span className="text-blue-600 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    Leer más <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-500">
              <p>No se encontraron recursos que coincidan con tu búsqueda.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 bg-gradient-cta text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-4 flex justify-center">
            <MiniDoctor type="success" message="¡Estoy listo para ayudarte!" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">¿Listo para tu Plan Ideal?</h2>
          <p className="text-base text-blue-50 mb-6 max-w-xl mx-auto">
            Asesores disponibles 24/7. Información transparente y oficial.
          </p>
          <Button 
            onClick={() => window.open(CONTACTO.whatsapp_link, '_blank')}
            className="bg-white text-primary-dark hover:bg-blue-50 font-bold px-8 py-3 text-base rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 border-none"
          >
            Contactar por WhatsApp
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
