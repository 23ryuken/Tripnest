import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';

const RIDES = [
  {
    status: 'UPCOMING',
    destination: 'City Airport',
    date: 'Tomorrow · 9:00 AM',
    driver: 'Driver to be assigned',
    fare: '$24–30 estimate',
    upcoming: true,
  },
  {
    status: 'COMPLETED',
    destination: 'Riverside Market',
    date: 'Monday · 4:20 PM',
    driver: 'Maya R. · ★ 4.9',
    fare: '$14.50',
    upcoming: false,
  },
  {
    status: 'COMPLETED',
    destination: 'Central Station',
    date: 'May 18 · 8:10 AM',
    driver: 'Daniel K. · ★ 4.8',
    fare: '$11.20',
    upcoming: false,
  },
];

export default function PassengerRidesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.four }]}>
      <Text style={styles.eyebrow}>YOUR TRAVEL</Text>
      <Text style={styles.title}>Your rides</Text>
      <Text style={styles.subtitle}>Upcoming plans and past journeys, all in one place.</Text>

      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          Sample trip history · bookings are not connected to a live service.
        </Text>
      </View>

      {RIDES.map((ride) => (
        <View key={`${ride.destination}-${ride.date}`} style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={[styles.status, ride.upcoming && styles.statusUpcoming]}>{ride.status}</Text>
            <Text style={styles.fare}>{ride.fare}</Text>
          </View>
          <View style={styles.route}>
            <View style={styles.routeMarks}>
              <View style={styles.pickupMark} />
              <View style={styles.routeLine} />
              <View style={styles.dropoffMark} />
            </View>
            <View style={styles.routeText}>
              <Text style={styles.from}>Current location</Text>
              <Text style={styles.destination}>{ride.destination}</Text>
            </View>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.driver}>{ride.driver}</Text>
            <Text style={styles.date}>{ride.date}</Text>
          </View>
          {ride.upcoming && (
            <Pressable accessibilityRole="button" style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Manage booking</Text>
            </Pressable>
          )}
          {!ride.upcoming && (
            <Pressable accessibilityRole="button" style={styles.rateButton}>
              <Text style={styles.rateButtonText}>Rate this ride</Text>
            </Pressable>
          )}
        </View>
      ))}

      <Link href="/" asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Plan a ride</Text>
        </Pressable>
      </Link>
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
  subtitle: {
    color: Brand.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  notice: {
    backgroundColor: Brand.primarySoft,
    borderRadius: 12,
    padding: Spacing.three,
  },
  noticeText: {
    color: Brand.primaryDark,
    fontSize: 13,
    lineHeight: 18,
  },
  card: {
    backgroundColor: Brand.white,
    borderColor: Brand.line,
    borderWidth: 1,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  statusUpcoming: {
    color: Brand.primary,
  },
  fare: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  route: {
    flexDirection: 'row',
    gap: Spacing.three,
    minHeight: 58,
  },
  routeMarks: {
    alignItems: 'center',
    width: 14,
    paddingVertical: Spacing.one,
  },
  pickupMark: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: Brand.primary,
  },
  routeLine: {
    flex: 1,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderColor: Brand.line,
  },
  dropoffMark: {
    width: 9,
    height: 9,
    borderRadius: 2,
    backgroundColor: Brand.accent,
  },
  routeText: {
    flex: 1,
    justifyContent: 'space-between',
  },
  from: {
    color: Brand.muted,
    fontSize: 13,
  },
  destination: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: Brand.line,
    paddingTop: Spacing.two,
    gap: 5,
  },
  driver: {
    color: Brand.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  date: {
    color: Brand.muted,
    fontSize: 12,
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 12,
  },
  secondaryButtonText: {
    color: Brand.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  rateButton: {
    alignItems: 'center',
    paddingVertical: Spacing.two,
    backgroundColor: Brand.primarySoft,
    borderRadius: 12,
  },
  rateButtonText: {
    color: Brand.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: Brand.primary,
    alignItems: 'center',
    borderRadius: 14,
    paddingVertical: Spacing.three,
  },
  primaryButtonText: {
    color: Brand.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
