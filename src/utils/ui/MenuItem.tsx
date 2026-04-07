import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

type MenuItemProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function MenuItem({ label, active, onPress }: MenuItemProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, active && styles.buttonActive]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 4,
  },
  buttonActive: {
    backgroundColor: colors.highlight,
  },
  text: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  textActive: {
    fontWeight: '600',
  },
});
