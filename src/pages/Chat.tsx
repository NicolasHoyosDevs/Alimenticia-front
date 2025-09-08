import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { ArrowLeft, Send, Bot, User, Loader2 } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  image?: string;
}

const Chat = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Si viene de análisis, crear mensaje inicial
    if (location.state?.isNewAnalysis) {
      const { image, context } = location.state;
      
      // Mensaje del usuario con la imagen
      const userMessage: Message = {
        id: Date.now().toString(),
        content: context || 'Analiza mi comida',
        isUser: true,
        timestamp: new Date(),
        image: image
      };

      // Respuesta real de la IA desde el backend
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: location.state?.aiResponse
          ? (typeof location.state.aiResponse === 'string'
              ? location.state.aiResponse
              : JSON.stringify(location.state.aiResponse, null, 2))
          : "No se recibió respuesta del análisis.",
        isUser: false,
        timestamp: new Date()
      };

      setMessages([userMessage, aiMessage]);
    }
  }, [location.state]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simular respuesta de IA
    await new Promise(resolve => setTimeout(resolve, 1500));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      content: generateAIResponse(inputMessage),
      isUser: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsLoading(false);
  };

  const generateAIResponse = (userInput: string): string => {
    const responses = [
      "¡Excelente pregunta! Basándome en tu perfil nutricional, te recomiendo...",
      "Es una gran consulta. Para tu objetivo específico, lo ideal sería...",
      "Me alegra que preguntes esto. Según tus necesidades nutricionales...",
      "Perfecto, puedo ayudarte con eso. Considerando tu nivel de actividad...",
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return `${randomResponse}

Para obtener información más específica y recomendaciones personalizadas completamente precisas, te sugiero consultar con un profesional de la nutrición. 

¿Hay algo más en lo que pueda ayudarte con tu alimentación?`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-steel-600 text-white p-6 sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="text-white hover:bg-white/20 mr-3 p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3">
              <Bot className="w-5 h-5 text-emerald-600" />
            </div>
            <h1 className="text-xl font-bold">NutriIA Assistant</h1>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 max-w-2xl mx-auto w-full p-4 space-y-4 pb-24">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <Bot className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-neutral-600 mb-2">
              ¡Hola! Soy tu asistente nutricional
            </h3>
            <p className="text-neutral-500">
              Comparte una foto de tu comida o hazme cualquier pregunta sobre nutrición.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[95%] ${message.isUser ? 'order-2' : 'order-1'}`}>
              <Card className={`shadow-soft border-0 ${
                message.isUser 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white'
              }`}>
                <CardContent className="p-3">
                  {message.image && (
                    <img
                      src={message.image}
                      alt="Comida"
                      className="w-32 h-32 object-cover rounded-lg mb-2"
                    />
                  )}
                  {message.isUser ? (
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  ) : (
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown>{
                        Array.isArray(message.content)
                          ? message.content.join('\n')
                          : message.content
                      }</ReactMarkdown>
                    </div>
                  )}
                  <p className={`text-xs mt-2 ${
                    message.isUser ? 'text-emerald-100' : 'text-neutral-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
              message.isUser 
                ? 'bg-emerald-100 text-emerald-600 order-1 mr-2' 
                : 'bg-steel-100 text-steel-600 order-2 ml-2'
            }`}>
              {message.isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[80%]">
              <Card className="shadow-soft border-0 bg-white">
                <CardContent className="p-3">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin text-steel-600" />
                    <p className="text-sm text-neutral-600">NutriIA está escribiendo...</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="w-8 h-8 bg-steel-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ml-2">
              <Bot className="w-4 h-4 text-steel-600" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-neutral-200 p-4">
        <div className="max-w-md mx-auto flex space-x-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta..."
            className="flex-1 h-12"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="h-12 px-4 bg-emerald-600 hover:bg-emerald-700"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Chat;
