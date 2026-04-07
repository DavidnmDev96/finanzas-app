import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../features/auth/LoginScreen';
import { ResumenScreen } from '../features/resumen/ResumenScreen';
import { GastosScreen } from '../features/gastos/GastosScreen';
import { IngresosScreen } from '../features/ingresos/IngresosScreen';
import { ConfiguracionScreen } from '../features/configuracion/ConfiguracionScreen';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../utils/theme/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {!isAuthenticated ? (
        // --- RUTAS PÚBLICAS ---
        // Al estar fuera del grupo autenticado, es lo único accesible al inicio
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        // --- RUTAS PRIVADAS ---
        // Cuando login() cambie el estado a true, estas pantallas aparecerán
        <>
          <Stack.Screen name="Resumen" component={ResumenScreen} />
          <Stack.Screen name="Gastos" component={GastosScreen} />
          <Stack.Screen name="Ingresos" component={IngresosScreen} />
          <Stack.Screen name="Configuracion" component={ConfiguracionScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}