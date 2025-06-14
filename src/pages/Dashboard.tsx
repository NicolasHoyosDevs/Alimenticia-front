
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Camera, User, TrendingUp, Apple, Clock } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-steel-600 text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-2">
            {getGreeting()}, {user?.email?.split('@')[0]}! 👋
          </h1>
          <p className="text-emerald-100">
            ¿Qué vas a comer hoy? Analicemos tu comida juntos.
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6 -mt-4">
        {/* Botón principal de análisis */}
        <Card className="shadow-card border-0 bg-white">
          <CardContent className="p-6">
            <Button
              onClick={() => navigate('/analyze')}
              className="w-full h-16 bg-coral-500 hover:bg-coral-600 text-white text-lg font-semibold rounded-xl shadow-soft"
            >
              <Camera className="w-6 h-6 mr-3" />
              Analizar mi Comida
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card 
            className="shadow-soft border-0 cursor-pointer hover:shadow-card transition-shadow"
            onClick={() => navigate('/profile')}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-steel-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-steel-600" />
              </div>
              <h3 className="font-semibold text-neutral-700 mb-1">Mi Perfil</h3>
              <p className="text-sm text-neutral-500">
                {user?.profile ? 'Editar perfil' : 'Configurar perfil'}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0 cursor-pointer hover:shadow-card transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-neutral-700 mb-1">Progreso</h3>
              <p className="text-sm text-neutral-500">Próximamente</p>
            </CardContent>
          </Card>
        </div>

        {/* Tips del día */}
        <Card className="shadow-soft border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Apple className="w-5 h-5 text-emerald-600 mr-2" />
              Consejo del Día
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-neutral-600 mb-3">
              💧 Recuerda beber al menos 8 vasos de agua al día. La hidratación es clave para un metabolismo saludable.
            </p>
            <div className="flex items-center text-sm text-neutral-500">
              <Clock className="w-4 h-4 mr-1" />
              Actualizado diariamente
            </div>
          </CardContent>
        </Card>

        {!user?.profile && (
          <Card className="shadow-soft border-2 border-coral-200 bg-coral-50">
            <CardContent className="p-4">
              <h3 className="font-semibold text-coral-700 mb-2">
                ¡Completa tu perfil!
              </h3>
              <p className="text-coral-600 text-sm mb-3">
                Para obtener recomendaciones más precisas, completa tu información nutricional.
              </p>
              <Button
                onClick={() => navigate('/profile')}
                size="sm"
                className="bg-coral-600 hover:bg-coral-700 text-white"
              >
                Configurar Ahora
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
