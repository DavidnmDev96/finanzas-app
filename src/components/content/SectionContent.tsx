import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../utils/theme/colors';

type SectionContentProps = {
  title: string;
  description: string;
};

export function SectionContent({ title, description }: SectionContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{description}</Text>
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
