import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Link } from 'expo-router';

import { Button } from '@/components/button';
import { Brand, Spacing } from '@/constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    Alert.alert('Login', `Email: ${email}\nPassword length: ${password.length}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        autoCapitalize="none"
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.buttonWrap}>
        <Button label="Log in" onPress={handleLogin} />
      </View>

      <Link href="/signup">
        <Text style={styles.linkText}>New here? Create an account</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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