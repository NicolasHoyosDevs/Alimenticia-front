import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Camera, Upload, ArrowLeft, Send, Loader2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import BottomNav from '../components/BottomNav';

const Analyze = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [context, setContext] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleImageCapture = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast({
        title: "Imagen requerida",
        description: "Por favor selecciona una imagen de tu comida",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      // Extrae solo la parte base64 de la imagen
      const base64 = selectedImage!.split(',')[1];
      const user_id = localStorage.getItem("user_id")!;
      const session_id = localStorage.getItem("session_id")!;
      const result = await import('../lib/api').then(m => m.analizarComida({
        user_id,
        session_id,
        input_image_bytes: base64,
        meal_context_description: context || 'Mi comida'
      }));
      console.log('Respuesta cruda del backend:', result);
      // Si la respuesta es un array, la unimos en un string
      let aiResponse = result;
      if (Array.isArray(result)) {
        aiResponse = result.join('\n');
      } else if (result && typeof result === 'object' && result.formatted_final_response) {
        aiResponse = Array.isArray(result.formatted_final_response)
          ? result.formatted_final_response.join('\n')
          : result.formatted_final_response;
      }
      navigate('/chat', { 
        state: { 
          image: selectedImage, 
          context: context || 'Mi comida',
          isNewAnalysis: true,
          aiResponse
        } 
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo analizar la imagen",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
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
          <h1 className="text-xl font-bold">Analizar mi Comida</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6 -mt-4">
        {/* Captura de imagen */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg">Foto de tu Comida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedImage ? (
              <div className="relative">
                <img
                  src={selectedImage}
                  alt="Comida seleccionada"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <Button
                  onClick={() => setSelectedImage(null)}
                  variant="secondary"
                  size="sm"
                  className="absolute top-2 right-2"
                >
                  Cambiar
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center">
                <Camera className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600 mb-4">
                  Toma una foto o selecciona una imagen de tu comida
                </p>
                <div className="space-y-2">
                  <Button
                    onClick={handleImageCapture}
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Tomar Foto
                  </Button>
                  <Button
                    onClick={handleImageCapture}
                    variant="outline"
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Subir desde Galería
                  </Button>
                </div>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageSelect}
              className="hidden"
            />
          </CardContent>
        </Card>

        {/* Contexto opcional */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg">Contexto (Opcional)</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Ej: Mi desayuno, almuerzo en el trabajo, cena familiar..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </CardContent>
        </Card>

        {/* Botón de análisis */}
        <Button
          onClick={handleAnalyze}
          disabled={!selectedImage || isAnalyzing}
          className="w-full h-14 bg-coral-500 hover:bg-coral-600 text-white text-lg font-semibold rounded-xl shadow-soft"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 mr-3 animate-spin" />
              Analizando...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-3" />
              Enviar para Análisis
            </>
          )}
        </Button>

        {/* Tips */}
        <Card className="shadow-soft border-0 bg-emerald-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-emerald-700 mb-2">
              💡 Tips para mejores resultados:
            </h3>
            <ul className="text-sm text-emerald-600 space-y-1">
              <li>• Toma la foto con buena iluminación</li>
              <li>• Incluye todos los elementos del plato</li>
              <li>• Evita sombras o reflejos</li>
              <li>• Añade contexto si es una preparación especial</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Analyze;
