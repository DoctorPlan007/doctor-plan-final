import React, { useEffect } from 'react';

interface SEOMetadataProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  schemaData?: Record<string, any>;
}

/**
 * 📱 Componente para inyectar metadatos SEO dinámicamente
 */
export const SEOMetadata: React.FC<SEOMetadataProps> = ({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  schemaData,
}) => {
  useEffect(() => {
    // Actualizar título
    document.title = title;

    // Actualizar meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Actualizar canonical
    if (canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
    }

    // Open Graph
    if (ogImage) {
      let ogImageMeta = document.querySelector('meta[property="og:image"]');
      if (!ogImageMeta) {
        ogImageMeta = document.createElement('meta');
        ogImageMeta.setAttribute('property', 'og:image');
        document.head.appendChild(ogImageMeta);
      }
      ogImageMeta.setAttribute('content', ogImage);
    }

    // Schema.org JSON-LD
    if (schemaData) {
      let schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schemaData);
    }
  }, [title, description, canonical, ogImage, schemaData]);

  return null;
};

/**
 * 🏢 Schema.org Organization
 */
export const createOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Doctor Plan',
  url: 'https://doctorplan.cl',
  logo: 'https://doctorplan.cl/logo.png',
  description: 'El único sistema que combina el análisis predictivo de IA sobre riesgos legales con la optimización de coberturas para superar los topes de Isapre',
  sameAs: [
    'https://www.linkedin.com/company/doctor-plan',
    'https://www.instagram.com/doctorplan',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Support',
    telephone: '+56-2-xxxx-xxxx',
    email: 'soporte@doctorplan.cl',
  },
});

/**
 * 🏥 Schema.org HealthAndSafety
 */
export const createHealthAndSafetySchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HealthAndSafety',
  name: 'Doctor Plan: Asesor Legal y Financiero en Salud',
  description:
    'El único sistema que combina el análisis predictivo de IA sobre riesgos legales con la optimización de coberturas para superar los topes de Isapre (Cobertura > 100%).',
  url: 'https://doctorplan.cl',
  image: 'https://doctorplan.cl/logo-doctor-plan.png',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://doctorplan.cl/cotizador?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
  provider: {
    '@type': 'Organization',
    name: 'Doctor Plan',
    logo: 'https://doctorplan.cl/logo.png',
  },
});

/**
 * ❓ Schema.org FAQPage
 */
export const createFAQSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

/**
 * 💼 Schema.org Service
 */
export const createServiceSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Cotización y Comparación de Planes de Salud Isapre',
  serviceType: 'Asesoría Financiera y de Salud',
  provider: {
    '@type': 'Organization',
    name: 'Doctor Plan',
  },
  areaServed: {
    '@type': 'Country',
    name: 'CL',
  },
  description:
    'Herramienta gratuita para evaluar, comparar y contratar planes de salud Isapre, siempre ajustados a la última normativa legal chilena.',
  url: 'https://doctorplan.cl/cotizador',
});

export default SEOMetadata;
