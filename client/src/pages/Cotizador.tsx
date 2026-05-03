import React, { useEffect } from 'react';
import CotizadorDoctorPlan from '@/components/CotizadorDoctorPlan';
import SEOMetadata, { createHealthAndSafetySchema, createFAQSchema } from '@/components/SEOMetadata';

const CotizadorPage: React.FC = () => {
  const faqs = [
    {
      question: 'Cómo Doctor Plan supera el 100% de la cobertura de mi Isapre?',
      answer:
        'Utilizamos un Algoritmo Propietario de Stacking que combina su plan base con un seguro complementario óptimo, diseñado para cubrir los vacíos y topes de su Isapre. Esto garantiza una protección real y mayor al límite del plan.',
    },
    {
      question: 'Mi información de salud está protegida?',
      answer:
        'Sí. Doctor Plan está blindado con tecnología Anti-Scraping y Serverless Architecture. La lógica de cálculo y sus datos sensibles nunca son visibles en el navegador, asegurando su privacidad y la incopiabilidad de nuestro algoritmo.',
    },
    {
      question: 'Cuál es el costo de usar Doctor Plan?',
      answer:
        'Doctor Plan es completamente gratuito. Nuestro objetivo es ayudarte a encontrar la mejor cobertura de salud sin costo alguno.',
    },
  ];

  useEffect(() => {
    // Inyectar schema de FAQs
    const faqSchema = document.createElement('script');
    faqSchema.type = 'application/ld+json';
    faqSchema.textContent = JSON.stringify(createFAQSchema(faqs));
    document.head.appendChild(faqSchema);

    return () => {
      document.head.removeChild(faqSchema);
    };
  }, []);

  return (
    <>
      <SEOMetadata
        title="Doctor Plan: Cotizador de Planes Isapre con Stacking"
        description="Compara planes de Isapre y descubre cómo superar los topes legales con nuestro algoritmo de Stacking. Análisis gratuito y seguro de tu cobertura de salud."
        canonical="https://doctorplan.cl/cotizador"
        ogImage="https://doctorplan.cl/og-cotizador.png"
        schemaData={createHealthAndSafetySchema()}
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
        <CotizadorDoctorPlan />
      </div>
    </>
  );
};

export default CotizadorPage;
