import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Brand, Spacing } from '@/constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    // Stand-in until we connect Supabase in Milestone 3.
    // Never show the password itself, only its length.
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

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log in</Text>
      </Pressable>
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
  button: {
    backgroundColor: Brand.primary,
    borderRadius: 16,
    paddingVertical: Spacing.three,
    marginTop: Spacing.two,
  },
  buttonText: {
    color: Brand.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});