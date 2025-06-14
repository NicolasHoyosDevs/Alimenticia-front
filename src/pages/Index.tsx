
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Leaf, Camera, MessageCircle, TrendingUp, Shield, Zap } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Camera,
      title: 'Análisis Visual',
      description: 'Toma una foto de tu comida y recibe análisis nutricional instantáneo'
    },
    {
      icon: MessageCircle,
      title: 'Chat con IA',
      description: 'Pregunta cualquier duda sobre nutrición a tu asistente personal'
    },
    {
      icon: TrendingUp,
      title: 'Seguimiento',
      description: 'Monitorea tu progreso hacia tus objetivos nutricionales'
    },
    {
      icon: Shield,
      title: 'Personalizado',
      description: 'Recomendaciones adaptadas a tus necesidades y restricciones'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-steel-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-md mx-auto px-6 py-12 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-steel-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-soft">
              <Leaf className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gradient mb-4">
              NutriIA
            </h1>
            <p className="text-xl text-neutral-600 mb-2">
              Tu Asistente Nutricional Personalizado
            </p>
            <p className="text-neutral-500">
              Toma decisiones alimenticias más inteligentes con el poder de la IA
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <Button
              onClick={() => navigate('/auth')}
              className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-semibold rounded-xl shadow-soft"
            >
              <Zap className="w-5 h-5 mr-2" />
              Comenzar Ahora
            </Button>
            <p className="text-sm text-neutral-500">
              Gratis • Sin tarjeta de crédito
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-md mx-auto px-6 pb-12">
        <h2 className="text-2xl font-bold text-center text-neutral-800 mb-8">
          ¿Cómo te ayudamos?
        </h2>
        
        <div className="space-y-4">
          {features.map(({ icon: Icon, title, description }, index) => (
            <Card key={index} className="shadow-card border-0 hover:shadow-soft transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-2">{title}</h3>
                    <p className="text-neutral-600 text-sm">{description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Bottom */}
        <div className="mt-12 text-center">
          <Card className="shadow-card border-2 border-coral-200 bg-gradient-to-r from-coral-50 to-emerald-50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-neutral-800 mb-2">
                ¡Empieza tu viaje nutricional hoy!
              </h3>
              <p className="text-neutral-600 mb-4">
                Únete a miles de usuarios que ya mejoraron sus hábitos alimenticios
              </p>
              <Button
                onClick={() => navigate('/auth')}
                className="w-full h-12 bg-coral-500 hover:bg-coral-600 text-white font-semibold"
              >
                Crear Cuenta Gratis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
