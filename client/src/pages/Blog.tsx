import { useState } from 'react';
import { Link } from 'wouter';
import ContactBar from '@/components/ContactBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, User } from 'lucide-react';

const blogPosts = [
  {
    id: 'como-elegir-isapre',
    title: 'Guía Definitiva: Cómo Elegir la Mejor Isapre en 2025',
    excerpt: 'Descubre los factores clave que debes considerar antes de contratar un plan de salud: cobertura, precio, excedentes y red de prestadores.',
    date: '15 Oct 2024',
    author: 'Dr. Plan',
    image: '/images/resource-guide.jpg',
    category: 'Guías'
  },
  {
    id: 'fonasa-vs-isapre',
    title: 'Fonasa vs Isapre: ¿Cuál me conviene más?',
    excerpt: 'Analizamos las diferencias fundamentales entre el sistema público y privado para que tomes una decisión informada según tus ingresos y necesidades.',
    date: '10 Oct 2024',
    author: 'Equipo Médico',
    image: '/images/resource-comparison.png',
    category: 'Comparativas'
  },
  {
    id: 'que-es-ges-caec',
    title: 'Entendiendo el GES y el CAEC: Tu Red de Seguridad',
    excerpt: 'Todo lo que necesitas saber sobre las Garantías Explícitas en Salud y la Cobertura Adicional para Enfermedades Catastróficas.',
    date: '05 Oct 2024',
    author: 'Asesoría Legal',
    image: '/images/resource-faq.png',
    category: 'Cobertura'
  },
  {
    id: 'alza-planes-isapre',
    title: '¿Por qué suben los planes de Isapre?',
    excerpt: 'Explicación detallada sobre el proceso de adecuación anual y qué opciones tienes si tu plan aumenta de precio.',
    date: '01 Oct 2024',
    author: 'Dr. Plan',
    image: '/images/resource-guide.jpg',
    category: 'Actualidad'
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <ContactBar />
      
      <div className="bg-primary-dark text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog de Salud</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Noticias, consejos y guías para entender mejor tu salud y tu plan.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-accent-cyan text-primary-dark text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.id}`}>
                  <Button variant="link" className="p-0 h-auto text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-2 mt-auto">
                    Leer artículo completo <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
