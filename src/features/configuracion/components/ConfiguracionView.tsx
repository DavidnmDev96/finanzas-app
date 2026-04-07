import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../utils/theme/colors';

export function ConfiguracionView() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuracion</Text>
      <Text style={styles.text}>
        Este modulo manejara perfil, moneda principal, categorias personalizadas,
        notificaciones y preferencias de seguridad.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  text: {
    color: colors.contentText,
    fontSize: 14,
    lineHeight: 20,
  },
});
