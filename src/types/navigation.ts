export type RouteKey = 'Resumen' | 'Gastos' | 'Ingresos' | 'Configuracion' | 'Login';

export type AppSection = {
  key: RouteKey;
  label: string;
  title: string;
};

export type RootStackParamList = {
  Resumen: undefined;
  Gastos: undefined;
  Ingresos: undefined;
  Configuracion: undefined;
  Login: undefined;
};
