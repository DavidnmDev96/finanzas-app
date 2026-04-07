import { StyleSheet, Text, View } from 'react-native';
import { APP_SECTIONS } from '../../constants/sections';
import { colors } from '../../utils/theme/colors';
import { RouteKey } from '../../types/navigation';
import { MenuItem } from '../../utils/ui/MenuItem';

type SideMenuProps = {
  activeSection: RouteKey;
  onSelectSection: (section: RouteKey) => void;
};

export function SideMenu({ activeSection, onSelectSection }: SideMenuProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú</Text>

      {APP_SECTIONS.map((section) => (
        <MenuItem
          key={section.key}
          label={section.label}
          active={activeSection === section.key}
          onPress={() => onSelectSection(section.key)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    height: '100%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: colors.border,
  },
  title: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
});
