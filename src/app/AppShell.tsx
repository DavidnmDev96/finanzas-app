import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { AppNavigator } from '../navigation/AppNavigator';
import { RootStackParamList, RouteKey } from '../types/navigation';
import { colors } from '../utils/theme/colors';
import { Footer } from '../utils/ui/Footer';
import { Header } from '../utils/ui/Header';
import { SideMenu } from '../utils/ui/SideMenu';

export default function AppShell() {
  const { isAuthenticated } = useAuth();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<RouteKey>('Resumen');

  const handleSelectSection = (section: RouteKey) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    if (navigationRef.isReady()) {
      navigationRef.navigate(section as any);
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      {/* Solo mostramos Header si el usuario está logueado */}
      {isAuthenticated && (
        <Header
          title="Finanzas App"
          isMenuOpen={isMenuOpen}
          onMenuPress={() => setIsMenuOpen((v) => !v)}
        />
      )}

      <View style={styles.body}>
        <NavigationContainer
          ref={navigationRef}
          onReady={() => {
            const currentRoute = navigationRef.getCurrentRoute()?.name as RouteKey | undefined;
            if (currentRoute) {
              setActiveSection(currentRoute);
            }
          }}
          onStateChange={() => {
            const currentRoute = navigationRef.getCurrentRoute()?.name as RouteKey | undefined;
            if (currentRoute && currentRoute !== activeSection) {
              setActiveSection(currentRoute);
            }
          }}
        >
          <AppNavigator />
        </NavigationContainer>

        {/* Solo mostramos el Menú Lateral si el usuario está logueado y el menú abierto */}
        {isAuthenticated && isMenuOpen && (
          <View style={styles.overlayContainer}>
            <SideMenu
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
            />
            <Pressable style={styles.backdrop} onPress={() => setIsMenuOpen(false)} />
          </View>
        )}
      </View>

      {/* Solo mostramos el Footer si el usuario está logueado */}
      {isAuthenticated && <Footer />}
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    position: 'relative',
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    zIndex: 10,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.45)',
  },
});