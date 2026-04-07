import AppShell from './src/app/AppShell';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
    return (
      <AuthProvider>
         <AppShell />
      </AuthProvider>
    );
  }