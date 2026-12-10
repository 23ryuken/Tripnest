import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';

import { Button } from '@/components/button';
import { TextField } from '@/components/text-field';
import { Brand, Spacing } from '@/constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin() {
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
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
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.previewNote}>
        Preview mode: login details are not authenticated yet.
      </Text>

      <View style={styles.form}>
        <TextField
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
        <TextField
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setError('');
          }}
        />
      </View>

      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}

      <View style={styles.buttonWrap}>
        <Button label="Log in" onPress={handleLogin} />
      </View>

      <Link href="/signup">
        <Text style={styles.linkText}>New here? Create an account</Text>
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
    marginTop: Spacing.two,
  },
  form: {
    gap: Spacing.three,
  },
  buttonWrap: {
    marginTop: Spacing.three,
  },
  linkText: {
    color: Brand.primary,
    marginTop: Spacing.four,
    textAlign: 'center',
  },
});