import { Pressable, StyleSheet, Text } from 'react-native';

import { Brand, Spacing } from '@/constants/theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
};

export function Button({ label, onPress, variant = 'primary' }: ButtonProps) {
  const isOutline = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, isOutline && styles.outline]}>
      <Text style={[styles.text, isOutline && styles.outlineText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Brand.primary,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: 16,
    alignItems: 'center',
  },
  text: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  outline: {
    backgroundColor: Brand.white,
    borderWidth: 1.5,
    borderColor: Brand.line,
  },
  outlineText: {
    color: Brand.ink,
  },
});