import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>© {new Date().getFullYear()} Tu App de Finanzas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  text: {
    color: colors.textFooter,
    fontSize: 12,
  },
});
