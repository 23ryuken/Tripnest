import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { Brand, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tripnest</Text>
      <Text style={styles.tagline}>Your ride, your way</Text>
      <Link href="../(auth)/login" style={styles.link}>
        <Text style={styles.tagline}>Go to login</Text>
      </Link>
      <Link href="../(auth)/signup" style={styles.link}>
        <Text style={styles.tagline}>Go to signup</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Brand.primary,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Brand.white,
  },
  tagline: {
    fontSize: 16,
    color: Brand.white,
    marginTop: Spacing.two,
  },
  link: {
    marginTop: Spacing.two,
  },
});