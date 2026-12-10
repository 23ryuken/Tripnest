import { StyleSheet, TextInput, TextInputProps } from 'react-native';

import { Brand, Spacing } from '@/constants/theme';

export function TextField({ style, ...rest }: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor={Brand.muted}
      {...rest}
      style={[styles.input, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 16,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    backgroundColor: Brand.surface,
    color: Brand.ink,
    fontSize: 16,
  },
});