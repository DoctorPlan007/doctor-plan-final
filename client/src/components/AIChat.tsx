import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const INITIAL_AI_MESSAGE = "¡Hola! Soy Doctor Plan 👨‍⚕️, tu experto en salud. Puedo informarte sobre Isapres, Fonasa, GES/AUGE, Ley de Urgencias y más. Toda mi información proviene de fuentes oficiales como la Superintendencia de Salud. ¿En qué puedo orientarte hoy?";

// Base de conocimientos ampliada con fuentes oficiales simuladas
const KNOWLEDGE_BASE: { [key: string]: string } = {
  'ges': 'El GES (Garantías Explícitas en Salud), antes AUGE, garantiza cobertura para 87 problemas de salud. Incluye garantías de acceso, oportunidad, protección financiera y calidad. Fuente: Superintendencia de Salud.',
  'auge': 'El AUGE ahora es GES. Cubre 87 patologías garantizadas por ley tanto en Fonasa como en Isapres. ¿Necesitas saber si tu condición está cubierta?',
  'fonasa': 'Fonasa es el seguro público. Se divide en tramos A, B, C y D según ingresos. Los tramos A y B tienen gratuidad total en la red pública. Los tramos C y D pagan copago del 10% y 20% respectivamente. Fuente: Fonasa.cl',
  'isapre': 'Las Isapres son aseguradoras privadas. Debes cotizar el 7% de tu sueldo imponible (con un tope). Ofrecen planes con mejores coberturas en clínicas privadas y menores tiempos de espera. ¿Quieres cotizar un plan?',
  'urgencia': 'La Ley de Urgencias garantiza atención inmediata en cualquier servicio de urgencia (público o privado) si hay riesgo vital o secuela funcional grave, sin exigir cheque en garantía. Fuente: Superintendencia de Salud.',
  'caec': 'La CAEC (Cobertura Adicional para Enfermedades Catastróficas) es un beneficio de las Isapres que financia hasta el 100% de los gastos por enfermedades de alto costo, tras pagar un deducible. Se debe activar en la Isapre.',
  'preexistencia': 'Las preexistencias son enfermedades diagnosticadas antes de contratar el plan. Deben declararse en la Declaración de Salud. Omitirlas puede causar el término del contrato.',
  'cotizacion': 'Para una cotización exacta, necesito que completes el formulario principal. Analizaremos tu perfil (edad, cargas, renta) para buscar el mejor plan en Colmena, Banmédica, Cruz Blanca, etc.',
  'default': 'Entiendo tu consulta. Para temas específicos de salud, me baso en normativas de la Superintendencia de Salud. ¿Podrías ser más específico? O si prefieres, puedo derivarte a un asesor humano para una cotización.'
};

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: INITIAL_AI_MESSAGE,
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Búsqueda simple de palabras clave
    for (const [key, response] of Object.entries(KNOWLEDGE_BASE)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    
    return KNOWLEDGE_BASE.default;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simular delay de respuesta IA
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputValue),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
            {/* Floating Chat Button with Bouncing Animation */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-20 h-20 transition-transform hover:scale-110 group"
        >
          <div className="relative animate-bounce-custom">
            <img
              src="/images/1000005484.png"
              alt="Doctor Plan"
              className="w-20 h-20 object-cover rounded-full shadow-2xl border-4 border-white bg-blue-50"
            />
            <div className="absolute -bottom-1 -right-1 bg-whatsapp rounded-full p-1.5 border-2 border-white animate-pulse shadow-glow">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-10 duration-300">
          {/* Header con Gradiente CTA */}
          <div className="p-4 text-white flex items-center justify-between bg-gradient-cta shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/images/1000005484.png"
                  alt="Doctor Plan"
                  className="w-12 h-12 object-cover rounded-full border-2 border-white/50 shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full shadow-glow"></span>
              </div>
              <div>
                <h3 className="font-bold text-base">Doctor Plan</h3>
                <p className="text-xs opacity-90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  En línea ahora
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Disclaimer */}
          <div className="bg-blue-50 p-2 text-xs text-blue-800 flex items-center gap-2 border-b border-blue-100">
            <Info className="w-4 h-4 shrink-0" />
            <span>Información basada en fuentes oficiales (Superintendencia de Salud, Fonasa).</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'ai' && (
                  <img
                    src="/images/1000005484.png"
                    alt="AI"
                    className="w-8 h-8 rounded-full mr-2 self-end border border-gray-200"
                  />
                )}
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className={`text-[10px] mt-1 block ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start items-end gap-2">
                <img
                  src="/images/1000005484.png"
                  alt="AI"
                  className="w-8 h-8 rounded-full border border-gray-200"
                />
                <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Pregunta sobre GES, Isapres..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="flex-1 focus-visible:ring-blue-500"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
