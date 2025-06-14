
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  userId: string;
  profile?: UserProfile;
  dailyNutrition?: DailyNutrition;
}

interface UserProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number;
  weight: number;
  targetWeight: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose-weight' | 'maintain-weight' | 'gain-weight' | 'gain-muscle';
  secondaryGoals: string[];
  restrictions: string[];
  allergies: string[];
  intolerances: string[];
  conditions: string[];
}

interface DailyNutrition {
  calories: number;
  proteins: number;
  carbohydrates: number;
  fats: number;
  fiber: number;
}

interface AuthContextType {
  user: User | null;
  login: (userId: string, password: string) => Promise<void>;
  register: (userId: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: UserProfile) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carga inicial
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (userId: string, password: string) => {
    setIsLoading(true);
    try {
      // Llamada real al backend
      const response = await import('../lib/api').then(m => m.login(userId, password));
      // El backend devuelve: { message, session_id, user: { ... } }
      const newUser = {
        id: response.session_id,
        userId: response.user.user_id,
        profile: {
          age: response.user.age,
          gender: response.user.sex,
          height: response.user.height_cm,
          weight: response.user.current_weight_kg,
          targetWeight: response.user.target_weight_kg,
          activityLevel: response.user.activity_level,
          goal: response.user.primary_goal,
          secondaryGoals: [],
          restrictions: [],
          allergies: [],
          intolerances: [],
          conditions: []
        }
      };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('user_id', response.user.user_id);
      localStorage.setItem('session_id', response.session_id);
    } finally {
      setIsLoading(false);
    }
  };


  const register = async (userId: string, password: string) => {
    setIsLoading(true);
    try {
      // Llamada real al backend para registro
      await import('../lib/api').then(m => m.register(userId, password));
      // Después de registrar, puedes hacer login automáticamente o pedir al usuario que lo haga
      // Aquí haremos login automático
      await login(userId, password);
    } finally {
      setIsLoading(false);
    }
  };


  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = async (profile: UserProfile) => {
    if (user) {
      setIsLoading(true);
      try {
        // Llamada real al backend para actualizar el perfil
        const payload = {
          user_id: user.userId,
          age: profile.age,
          sex: profile.gender,
          height_cm: profile.height,
          current_weight_kg: profile.weight,
          activity_level: profile.activityLevel,
          primary_goal: profile.goal,
          target_weight_kg: profile.targetWeight,
          secondary_goals: profile.secondaryGoals,
          dietary_restrictions: profile.restrictions,
          allergies: profile.allergies,
          intolerances: profile.intolerances,
          medical_conditions: profile.conditions
        };
        await import('../lib/api').then(m => m.updateProfile(payload));
        // Puedes actualizar el usuario local si el backend devuelve datos nuevos
        const updatedUser = { ...user, profile };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      } finally {
        setIsLoading(false);
      }
    }
  };


  // Función simulada para calcular macronutrientes (esto normalmente se haría en el backend)
  const calculateDailyNutrition = (profile: UserProfile): DailyNutrition => {
    // Cálculo básico de BMR usando fórmula Harris-Benedict
    let bmr;
    if (profile.gender === 'male') {
      bmr = 88.362 + (13.397 * profile.weight) + (4.799 * profile.height) - (5.677 * profile.age);
    } else {
      bmr = 447.593 + (9.247 * profile.weight) + (3.098 * profile.height) - (4.330 * profile.age);
    }

    // Factor de actividad
    const activityFactors = {
      'sedentary': 1.2,
      'light': 1.375,
      'moderate': 1.55,
      'active': 1.725,
      'very-active': 1.9
    };

    let calories = bmr * activityFactors[profile.activityLevel];

    // Ajustar según objetivo
    if (profile.goal === 'lose-weight') {
      calories -= 500; // Déficit calórico
    } else if (profile.goal === 'gain-weight' || profile.goal === 'gain-muscle') {
      calories += 300; // Superávit calórico
    }

    // Distribución de macronutrientes
    const proteins = Math.round((calories * 0.25) / 4); // 25% de calorías en proteínas
    const carbohydrates = Math.round((calories * 0.45) / 4); // 45% en carbohidratos
    const fats = Math.round((calories * 0.30) / 9); // 30% en grasas
    const fiber = Math.round(profile.weight * 0.5); // 0.5g por kg de peso

    return {
      calories: Math.round(calories),
      proteins,
      carbohydrates,
      fats,
      fiber
    };
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateProfile,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export type { UserProfile, DailyNutrition };
