import { useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import {
  DriverAction,
  DriverCard,
  DriverNotice,
  DriverScreen,
  DriverStat,
  driverStyles,
} from '@/components/driver-ui';
import { Brand, Spacing } from '@/constants/theme';

export default function DriverHomeScreen() {
  const [online, setOnline] = useState(false);

  return (
    <DriverScreen
      eyebrow="DRIVER SPACE"
      title="Welcome, Alex"
      subtitle="Manage your availability, trips, and earnings.">
      <View style={styles.topLinks}>
        <Link href="/" asChild>
          <Pressable>
            <Text style={styles.modeLink}>Passenger app</Text>
          </Pressable>
        </Link>
        <Link href="/driver/profile" asChild>
          <Pressable>
            <Text style={styles.modeLink}>Driver profile</Text>
          </Pressable>
        </Link>
      </View>

      <DriverNotice
        title="Verification required"
        detail="Complete driver and vehicle verification before going online or accepting real ride requests."
      />

      <DriverCard>
        <View style={driverStyles.row}>
          <View style={styles.availabilityCopy}>
            <Text style={styles.cardTitle}>Your availability</Text>
            <Text style={styles.bodyText}>
              {online ? 'You are online and ready for requests.' : 'You are currently offline.'}
            </Text>
          </View>
          <Switch
            accessibilityLabel="Driver availability"
            disabled
            value={online}
            onValueChange={setOnline}
            trackColor={{ false: Brand.line, true: Brand.primary }}
            thumbColor={Brand.white}
          />
        </View>
        <Text style={styles.hint}>Availability unlocks after verification approval.</Text>
      </DriverCard>

      <DriverCard>
        <View style={driverStyles.row}>
          <DriverStat label="This week" value="$486" />
          <View style={driverStyles.divider} />
          <DriverStat label="Completed trips" value="18" />
          <View style={driverStyles.divider} />
          <DriverStat label="Rating" value="4.92" />
        </View>
        <Text style={styles.sampleLabel}>Sample figures · no earnings are being recorded.</Text>
      </DriverCard>

      <Text style={driverStyles.sectionTitle}>Your driver tools</Text>
      <DriverAction href="/driver/requests" title="Ride requests" detail="Review nearby requests" />
      <DriverAction href="/driver/trips" title="Scheduled and completed" detail="Manage your trips" />
      <DriverAction href="/driver/earnings" title="Earnings" detail="Review weekly totals and payouts" />
      <DriverAction href="/driver/profile" title="Profile and verification" detail="Documents and vehicle details" />
    </DriverScreen>
  );
}

const styles = StyleSheet.create({
  topLinks: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  modeLink: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  availabilityCopy: {
    flex: 1,
    gap: Spacing.two,
  },
  cardTitle: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  bodyText: {
    color: Brand.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  hint: {
    color: Brand.primaryDark,
    backgroundColor: Brand.primarySoft,
    borderRadius: 10,
    padding: Spacing.two,
    fontSize: 12,
  },
  sampleLabel: {
    color: Brand.muted,
    fontSize: 11,
  },
});
