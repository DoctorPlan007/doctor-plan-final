import { useRoute } from 'wouter';
import ContactBar from '@/components/ContactBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { Link } from 'wouter';

// Datos simulados (en una app real vendrían de una API o CMS)
const postsData: Record<string, any> = {
  'como-elegir-isapre': {
    title: 'Guía Definitiva: Cómo Elegir la Mejor Isapre en 2025',
    date: '15 Oct 2024',
    author: 'Dr. Plan',
    image: '/images/resource-guide.jpg',
    content: `
      <p class="mb-4">Elegir un plan de salud es una de las decisiones financieras y de bienestar más importantes que tomarás. Con tantas opciones disponibles, puede ser abrumador. Aquí te desglosamos lo que realmente importa.</p>
      
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Evalúa tu perfil de salud</h3>
      <p class="mb-4">No existe el "mejor plan" universal. Si eres joven y soltero, quizás prefieras un plan con menor precio base y cobertura hospitalaria alta. Si tienes familia, la cobertura ambulatoria y de urgencias pediátricas es crucial.</p>

      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Revisa la Red de Prestadores</h3>
      <p class="mb-4">¿Dónde quieres atenderte? Los planes "Preferentes" te obligan a ir a ciertas clínicas para tener la cobertura máxima. Los planes "Libre Elección" te dan más libertad pero suelen ser más caros.</p>

      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Ojo con los Topes</h3>
      <p class="mb-4">Un plan puede decir "cobertura 90%", pero si tiene un tope bajo en UF por evento, terminarás pagando mucho de tu bolsillo. Busca planes con topes altos o sin tope en hospitalización.</p>

      <div class="bg-blue-50 p-6 rounded-xl border-l-4 border-accent-cyan my-8">
        <h4 class="font-bold text-blue-900 mb-2">Consejo del Experto</h4>
        <p class="text-blue-800">Siempre compara el "Precio Final" vs "Cobertura Real". A veces pagar 0.5 UF más al mes te ahorra millones ante una enfermedad grave.</p>
      </div>
    `
  },
  // Fallback genérico para otros posts
  'default': {
    title: 'Artículo no encontrado',
    date: '-',
    author: '-',
    image: '/images/resource-faq.png',
    content: '<p>Lo sentimos, el artículo que buscas no está disponible.</p>'
  }
};

export default function BlogPost() {
  const [match, params] = useRoute('/blog/:id');
  const postId = params?.id || '';
  const post = postsData[postId] || postsData['como-elegir-isapre']; // Fallback al primero para demo

  return (
    <div className="min-h-screen bg-white font-sans">
      <ContactBar />
      
      <article>
        {/* Header del Artículo */}
        <div className="relative h-[400px] w-full">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-4 md:p-12">
            <div className="max-w-4xl mx-auto text-white">
              <Link href="/blog">
                <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 mb-6 pl-0 gap-2">
                  <ArrowLeft className="w-4 h-4" /> Volver al Blog
                </Button>
              </Link>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
              <div className="flex items-center gap-6 text-sm md:text-base text-white/90">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido */}
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div 
            className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          {/* Share & CTA */}
          <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-900">Compartir:</span>
              <Button variant="outline" size="icon" className="rounded-full hover:bg-blue-50 hover:text-blue-600 border-gray-200">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
            <Button 
              onClick={() => window.open('https://wa.me/56995179374', '_blank')}
              className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Cotizar este plan en WhatsApp
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
