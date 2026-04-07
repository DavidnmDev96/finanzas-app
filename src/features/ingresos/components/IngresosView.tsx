import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../utils/theme/colors';

export function IngresosView() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Listado de ingresos</Text>
      <Text style={styles.text}>
        Este modulo tendra fuentes de ingreso, recurrencia mensual y analisis
        comparativo con los gastos para calcular ahorro neto.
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
