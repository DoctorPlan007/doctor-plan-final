import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const stories = [
  {
    name: 'María González',
    plan: 'Plan Preferente Colmena',
    quote: 'Gracias a Doctor Plan encontré una cobertura excelente para mi maternidad. El proceso fue rápido y muy claro.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces'
  },
  {
    name: 'Carlos Ruiz',
    plan: 'Plan Libre Elección Banmédica',
    quote: 'Me ayudaron a comparar entre muchas opciones y elegí la que mejor se ajustaba a mi presupuesto. ¡Muy recomendado!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces'
  },
  {
    name: 'Ana Silva',
    plan: 'Plan Familiar Cruz Blanca',
    quote: 'La asesoría por WhatsApp fue increíble. Resolvieron todas mis dudas sobre el GES y coberturas adicionales.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces'
  }
];

export default function SuccessStories() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Historias de <span className="text-tornasol">Éxito</span>
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Miles de chilenos ya encontraron su plan ideal con nosotros
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-blue-500">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-blue-100"
                  />
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-4">"{story.quote}"</p>
                <h4 className="font-bold text-gray-900">{story.name}</h4>
                <p className="text-sm text-blue-600 font-medium">{story.plan}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
