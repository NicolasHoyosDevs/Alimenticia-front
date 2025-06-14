
import React, { useState } from 'react';
import { useAuth, UserProfile } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { ArrowLeft, Save, LogOut } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import BottomNav from '../components/BottomNav';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [profile, setProfile] = useState<UserProfile>(user?.profile || {
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    activityLevel: 'moderate',
    goal: 'maintain-weight',
    restrictions: [],
    allergies: [],
    conditions: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profile);
    toast({
      title: "¡Perfil actualizado!",
      description: "Tu información nutricional ha sido guardada correctamente"
    });
    navigate('/dashboard');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-steel-600 text-white p-6">
        <div className="max-w-md mx-auto flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="text-white hover:bg-white/20 mr-3 p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Mi Perfil Nutricional</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6 -mt-4">
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg">Información Personal</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Edad</Label>
                  <Input
                    id="age"
                    type="number"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                    min="10"
                    max="100"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Género</Label>
                  <Select
                    value={profile.gender}
                    onValueChange={(value: 'male' | 'female' | 'other') => 
                      setProfile({ ...profile, gender: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Masculino</SelectItem>
                      <SelectItem value="female">Femenino</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={profile.height}
                    onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                    min="100"
                    max="250"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={profile.weight}
                    onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                    min="30"
                    max="300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activity">Nivel de Actividad</Label>
                <Select
                  value={profile.activityLevel}
                  onValueChange={(value: any) => 
                    setProfile({ ...profile, activityLevel: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentario</SelectItem>
                    <SelectItem value="light">Actividad ligera</SelectItem>
                    <SelectItem value="moderate">Actividad moderada</SelectItem>
                    <SelectItem value="active">Activo</SelectItem>
                    <SelectItem value="very-active">Muy activo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Objetivo Principal</Label>
                <Select
                  value={profile.goal}
                  onValueChange={(value: any) => 
                    setProfile({ ...profile, goal: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lose-weight">Perder peso</SelectItem>
                    <SelectItem value="maintain-weight">Mantener peso</SelectItem>
                    <SelectItem value="gain-weight">Ganar peso</SelectItem>
                    <SelectItem value="gain-muscle">Ganar músculo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="restrictions">Restricciones Dietéticas</Label>
                <Textarea
                  id="restrictions"
                  placeholder="Ej: vegetariano, vegano, sin gluten..."
                  value={profile.restrictions.join(', ')}
                  onChange={(e) => setProfile({ 
                    ...profile, 
                    restrictions: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                  })}
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Alergias Alimentarias</Label>
                <Textarea
                  id="allergies"
                  placeholder="Ej: frutos secos, mariscos, lactosa..."
                  value={profile.allergies.join(', ')}
                  onChange={(e) => setProfile({ 
                    ...profile, 
                    allergies: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                  })}
                  rows={2}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar Perfil
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-card border-0">
          <CardContent className="p-4">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
