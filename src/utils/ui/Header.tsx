import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';

type HeaderProps = {
  title: string;
  isMenuOpen: boolean;
  onMenuPress: () => void;
};

export function Header({ title, isMenuOpen, onMenuPress }: HeaderProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        {isMenuOpen ? (
          <Text style={styles.closeIcon}>X</Text>
        ) : (
          <>
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
          </>
        )}
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  menuButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  menuLine: {
    width: 20,
    height: 2,
    borderRadius: 999,
    backgroundColor: colors.textSecondary,
  },
  closeIcon: {
    color: colors.textSecondary,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 18,
    fontWeight: '600',
  },
  spacer: {
    width: 32,
  },
});
