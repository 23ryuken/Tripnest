import { useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';

const DESTINATIONS = [
  { name: 'Westlands', detail: '14 km · 25 min', icon: 'W' },
  { name: 'Jomo Kenyatta Airport', detail: '18 km · 34 min', icon: 'A' },
  { name: 'Nairobi CBD', detail: '6 km · 15 min', icon: 'C' },
];

const RIDES = [
  { name: 'Standard', detail: 'Seats 4', price: 'KSh 650', icon: 'S' },
  { name: 'Comfort', detail: 'Seats 4', price: 'KSh 900', icon: 'C' },
  { name: 'Premium', detail: 'Seats 4', price: 'KSh 1,500', icon: 'P' },
];

export default function PassengerHomeScreen() {
  const insets = useSafeAreaInsets();
  const [destination, setDestination] = useState('');
  const [rideNow, setRideNow] = useState(true);
  const [selectedRide, setSelectedRide] = useState('Standard');
  const [message, setMessage] = useState('Choose a destination to continue');

  function requestRide() {
    if (!destination.trim()) {
      setMessage('Add a destination to request a ride');
      return;
    }
    setMessage(`${selectedRide} ride requested to ${destination}`);
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 10 }]}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><View style={styles.brandMarkInner} /></View>
          <Text style={styles.brand}>TRIPNEST</Text>
        </View>
        <Link href="/driver" asChild>
          <Pressable style={styles.notificationButton} accessibilityRole="button">
            <Text style={styles.notificationText}>•••</Text>
          </Pressable>
        </Link>
      </View>

      <View style={styles.modeRow}>
        <Pressable
          onPress={() => setRideNow(true)}
          accessibilityRole="button"
          style={[styles.modeButton, rideNow && styles.modeButtonSelected]}>
          <Text style={[styles.modeText, rideNow && styles.modeTextSelected]}>One-time</Text>
        </Pressable>
        <Pressable
          onPress={() => setRideNow(false)}
          accessibilityRole="button"
          style={[styles.modeButton, !rideNow && styles.modeButtonSelected]}>
          <Text style={[styles.modeText, !rideNow && styles.modeTextSelected]}>Scheduled</Text>
        </Pressable>
      </View>

      <View style={styles.mapCard}>
        <View style={styles.mapGrid}>
          <View style={styles.routeLine} />
          <View style={styles.pickupPin}><View style={styles.pinDot} /></View>
          <View style={styles.destinationPin}><View style={styles.pinDot} /></View>
        </View>
        <View style={styles.locationCard}>
          <View style={styles.locationRow}>
            <View style={styles.locationDot} />
            <View style={styles.locationCopy}>
              <Text style={styles.locationLabel}>PICKUP</Text>
              <Text style={styles.locationText}>JKIA, Terminal 1</Text>
            </View>
            <Text style={styles.locationAction}>⌄</Text>
          </View>
          <View style={styles.locationDivider} />
          <View style={styles.locationRow}>
            <View style={styles.destinationDot} />
            <TextInput
              accessibilityLabel="Search destination"
              style={styles.destinationInput}
              placeholder="Where are you going?"
              placeholderTextColor={Brand.muted}
              value={destination}
              onChangeText={setDestination}
              returnKeyType="search"
            />
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular destinations</Text>
        <Text style={styles.sectionAction}>View all</Text>
      </View>

      {DESTINATIONS.map((place) => (
        <Pressable
          key={place.name}
          accessibilityRole="button"
          onPress={() => setDestination(place.name)}
          style={styles.destinationCard}>
          <View style={styles.destinationIcon}><Text style={styles.destinationIconText}>{place.icon}</Text></View>
          <View style={styles.destinationCopy}>
            <Text style={styles.destinationName}>{place.name}</Text>
            <Text style={styles.destinationDetail}>{place.detail}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Choose ride type</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rideOptions}>
        {RIDES.map((ride) => (
          <Pressable
            key={ride.name}
            accessibilityRole="button"
            onPress={() => setSelectedRide(ride.name)}
            style={[styles.rideCard, selectedRide === ride.name && styles.rideCardSelected]}>
            <View style={styles.carShape}><View style={styles.carWindow} /></View>
            <Text style={styles.rideName}>{ride.name}</Text>
            <Text style={styles.rideDetail}>{ride.detail}</Text>
            <Text style={styles.ridePrice}>{ride.price}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable accessibilityRole="button" onPress={requestRide} style={styles.requestButton}>
        <Text style={styles.requestButtonText}>{rideNow ? 'Request Ride' : 'Schedule Ride'}</Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={styles.previewNote}>{message}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkInner: {
    width: 13,
    height: 13,
    borderWidth: 3,
    borderColor: Brand.white,
    borderRadius: 7,
  },
  brand: {
    color: '#101E31',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Brand.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationText: {
    color: Brand.primaryDark,
    fontSize: 12,
    letterSpacing: 2,
  },
  modeRow: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: '#E8EEF5',
    borderRadius: 10,
    padding: 3,
  },
  modeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  modeButtonSelected: { backgroundColor: Brand.primary, borderRadius: 999 },
  modeText: { color: '#66758A', fontSize: 13, fontWeight: '700' },
  modeTextSelected: { color: Brand.white },
  mapCard: {
    height: 230,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#DCECF4',
  },
  mapGrid: {
    flex: 1,
    backgroundColor: '#EAF3F7',
  },
  routeLine: {
    position: 'absolute',
    width: 5,
    height: 150,
    backgroundColor: '#1D69C6',
    borderRadius: 3,
    left: 48,
    top: 22,
    transform: [{ rotate: '28deg' }],
  },
  pickupPin: {
    position: 'absolute',
    left: 38,
    bottom: 52,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  destinationPin: {
    position: 'absolute',
    right: 70,
    top: 25,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Brand.white },
  locationCard: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: Brand.white,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  locationRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  locationDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Brand.primary },
  destinationDot: { width: 10, height: 10, borderRadius: 2, backgroundColor: Brand.accent },
  locationCopy: { flex: 1 },
  locationLabel: { color: Brand.muted, fontSize: 9, fontWeight: '800' },
  locationText: { color: Brand.ink, fontSize: 13, fontWeight: '700', marginTop: 2 },
  locationAction: { color: Brand.muted, fontSize: 18 },
  locationDivider: { height: 1, backgroundColor: Brand.line },
  destinationInput: { flex: 1, color: Brand.ink, fontSize: 14, minHeight: 48 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    color: Brand.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionAction: { color: Brand.primary, fontSize: 12, fontWeight: '700' },
  destinationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 16,
    padding: 12,
    gap: 12,
  },
  destinationIcon: {
    width: 42,
    height: 42,
    backgroundColor: Brand.primarySoft,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  destinationIconText: { color: Brand.primaryDark, fontSize: 13, fontWeight: '800' },
  destinationCopy: { flex: 1 },
  destinationName: { color: Brand.ink, fontSize: 14, fontWeight: '700' },
  destinationDetail: { color: Brand.muted, fontSize: 12, marginTop: 3 },
  chevron: { color: Brand.muted, fontSize: 24 },
  rideOptions: { gap: 10, paddingRight: 16 },
  rideCard: {
    width: 142,
    height: 150,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.line,
    backgroundColor: Brand.white,
    padding: 12,
  },
  rideCardSelected: { borderColor: Brand.primary, backgroundColor: '#F7FBFF' },
  carShape: {
    width: 78,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#9DC2EA',
    alignSelf: 'center',
    justifyContent: 'flex-end',
  },
  carWindow: {
    width: 34,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#DDF0FF',
    alignSelf: 'center',
    marginBottom: 7,
  },
  rideName: { color: Brand.ink, fontSize: 13, fontWeight: '700', marginTop: 9 },
  rideDetail: { color: Brand.muted, fontSize: 11, marginTop: 2 },
  ridePrice: { color: Brand.primaryDark, fontSize: 13, fontWeight: '800', marginTop: 5 },
  requestButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    backgroundColor: Brand.primary,
    borderRadius: 16,
    marginTop: 4,
  },
  requestButtonText: {
    color: Brand.white,
    fontSize: 15,
    fontWeight: '700',
  },
  previewNote: {
    color: Brand.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});
