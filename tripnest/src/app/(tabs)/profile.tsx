import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';

const SETTINGS = [
  { title: 'Payment methods', detail: 'Manage cards and payment options' },
  { title: 'Payment history', detail: 'Review past ride charges' },
  { title: 'Notifications', detail: 'Ride updates and reminders' },
  { title: 'Help and safety', detail: 'Get assistance with a trip' },
];

export default function PassengerProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.four }]}>
      <Text style={styles.eyebrow}>ACCOUNT</Text>
      <Text style={styles.title}>Your profile</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AJ</Text>
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.email}>alex.johnson@example.com</Text>
        </View>
        <Pressable accessibilityRole="button">
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Tripnest Plus</Text>
        <Text style={styles.bannerText}>Your rides, preferences, and payment details in one place.</Text>
      </View>

      <Text style={styles.sectionTitle}>Preferences and support</Text>
      <View style={styles.settingsCard}>
        {SETTINGS.map((item, index) => (
          <View key={item.title}>
            {index > 0 && <View style={styles.divider} />}
            <Pressable accessibilityRole="button" style={styles.settingRow}>
              <View style={styles.settingCopy}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingDetail}>{item.detail}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Link href="/driver" asChild>
        <Pressable style={styles.driverLink}>
          <View>
            <Text style={styles.driverTitle}>Want to drive with Tripnest?</Text>
            <Text style={styles.driverDetail}>Set up a driver profile and start verification.</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </Link>

      <Text style={styles.previewNote}>Profile and payment services are not connected yet.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.surface,
  },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    paddingBottom: 120,
    gap: Spacing.three,
  },
  eyebrow: {
    color: Brand.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  title: {
    color: Brand.ink,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.line,
    padding: Spacing.three,
    borderRadius: 18,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Brand.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Brand.primaryDark,
    fontSize: 15,
    fontWeight: '800',
  },
  profileCopy: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: Brand.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  email: {
    color: Brand.muted,
    fontSize: 12,
  },
  editText: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  banner: {
    backgroundColor: Brand.primary,
    borderRadius: 18,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  bannerTitle: {
    color: Brand.white,
    fontSize: 18,
    fontWeight: '700',
  },
  bannerText: {
    color: '#E8F6F0',
    fontSize: 13,
    lineHeight: 19,
  },
  sectionTitle: {
    color: Brand.ink,
    fontSize: 17,
    fontWeight: '700',
    marginTop: Spacing.one,
  },
  settingsCard: {
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
  },
  divider: {
    height: 1,
    backgroundColor: Brand.line,
  },
  settingRow: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  settingCopy: {
    flex: 1,
    gap: 4,
  },
  settingTitle: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  settingDetail: {
    color: Brand.muted,
    fontSize: 12,
  },
  chevron: {
    color: Brand.muted,
    fontSize: 24,
  },
  driverLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 16,
    backgroundColor: Brand.white,
    padding: Spacing.three,
  },
  driverTitle: {
    color: Brand.primaryDark,
    fontSize: 14,
    fontWeight: '700',
  },
  driverDetail: {
    color: Brand.muted,
    fontSize: 12,
    marginTop: Spacing.one,
  },
  previewNote: {
    color: Brand.muted,
    textAlign: 'center',
    fontSize: 12,
  },
});
