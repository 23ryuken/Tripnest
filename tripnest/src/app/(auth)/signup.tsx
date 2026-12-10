import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Link, router } from 'expo-router';

import { Button } from '@/components/button';
import { Brand, Spacing } from '@/constants/theme';

export default function SignupScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  function handleSignup() {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields to continue.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    router.replace('/(tabs)');
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.previewNote}>
        Preview mode: account details are not saved yet.
      </Text>

      <TextInput
        accessibilityLabel="Full name"
        style={styles.input}
        placeholder="Full name"
        value={fullName}
        onChangeText={(value) => {
          setFullName(value);
          setError('');
        }}
      />
      <TextInput
        accessibilityLabel="Email"
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          setError('');
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput
        accessibilityLabel="Password"
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        autoCapitalize="none"
        value={password}
        onChangeText={(value) => {
          setPassword(value);
          setError('');
        }}
      />
      <TextInput
        accessibilityLabel="Confirm password"
        style={styles.input}
        placeholder="Confirm password"
        secureTextEntry
        autoCapitalize="none"
        value={confirmPassword}
        onChangeText={(value) => {
          setConfirmPassword(value);
          setError('');
        }}
      />

      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}

      <View style={styles.buttonWrap}>
        <Button label="Continue" onPress={handleSignup} />
      </View>

      <Link href="/login">
        <Text style={styles.linkText}>Already have an account? Log in</Text>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.white,
  },
  container: {
    flexGrow: 1,
    padding: Spacing.four,
    justifyContent: 'center',
    backgroundColor: Brand.white,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Brand.ink,
    marginBottom: Spacing.four,
  },
  previewNote: {
    color: Brand.muted,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: Spacing.three,
  },
  error: {
    color: Brand.danger,
    fontSize: 13,
    marginBottom: Spacing.two,
  },
  input: {
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 16,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.three,
    backgroundColor: Brand.surface,
  },
  buttonWrap: {
    marginTop: Spacing.two,
  },
  linkText: {
    color: Brand.primary,
    marginTop: Spacing.four,
    textAlign: 'center',
  },
});