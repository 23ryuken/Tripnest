import { useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';

const DESTINATIONS = ['Central Station', 'Riverside Market', 'City Airport'];

const DRIVERS = [
  { name: 'Maya R.', car: 'Toyota Prius', rating: '4.9', eta: '3 min', initials: 'MR' },
  { name: 'Daniel K.', car: 'Honda Civic', rating: '4.8', eta: '5 min', initials: 'DK' },
];

const FARES = [
  { name: 'Tripnest Go', detail: 'Affordable everyday rides', price: '$12–16', selected: true },
  { name: 'Tripnest XL', detail: 'Room for up to 6', price: '$19–24', selected: false },
];

export default function PassengerHomeScreen() {
  const insets = useSafeAreaInsets();
  const [destination, setDestination] = useState('');
  const [schedule, setSchedule] = useState(false);
  const [selectedTime, setSelectedTime] = useState('Today · 5:30 PM');
  const [message, setMessage] = useState('');

  function prepareRequest() {
    if (!destination.trim()) {
      setMessage('Add a destination to see ride options.');
      return;
    }
    setMessage(
      `${schedule ? `Scheduled for ${selectedTime}` : 'Ride'} preview ready for ${destination.trim()}. No booking was sent.`,
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.three }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>tripnest</Text>
          <Text style={styles.eyebrow}>YOUR CITY, YOUR WAY</Text>
        </View>
        <Link href="/driver" asChild>
          <Pressable style={styles.modeButton}>
            <Text style={styles.modeButtonText}>Drive with us</Text>
          </Pressable>
        </Link>
      </View>

      <View style={styles.heading}>
        <Text style={styles.title}>Where to?</Text>
        <Text style={styles.subtitle}>A ride is a few taps away.</Text>
      </View>

      <View style={styles.searchCard}>
        <View style={styles.locationRow}>
          <View style={styles.pickupMarker} />
          <View style={styles.locationCopy}>
            <Text style={styles.fieldLabel}>PICKUP</Text>
            <Text style={styles.locationText}>Current location</Text>
          </View>
          <Text style={styles.changeText}>Change</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.destinationRow}>
          <View style={styles.destinationMarker} />
          <TextInput
            accessibilityLabel="Search destination"
            style={styles.destinationInput}
            placeholder="Search destination"
            placeholderTextColor={Brand.muted}
            value={destination}
            onChangeText={(text) => {
              setDestination(text);
              setMessage('');
            }}
            returnKeyType="search"
          />
        </View>
        {!destination.trim() && (
          <View style={styles.suggestions}>
            {DESTINATIONS.map((place) => (
              <Pressable
                accessibilityRole="button"
                key={place}
                onPress={() => setDestination(place)}
                style={styles.suggestion}>
                <Text style={styles.suggestionIcon}>↗</Text>
                <Text style={styles.suggestionText}>{place}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>

      <View style={styles.rideTypeRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: !schedule }}
          onPress={() => setSchedule(false)}
          style={[styles.rideType, !schedule && styles.rideTypeSelected]}>
          <Text style={[styles.rideTypeText, !schedule && styles.rideTypeTextSelected]}>Ride now</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: schedule }}
          onPress={() => setSchedule(true)}
          style={[styles.rideType, schedule && styles.rideTypeSelected]}>
          <Text style={[styles.rideTypeText, schedule && styles.rideTypeTextSelected]}>Schedule</Text>
        </Pressable>
      </View>

      {schedule && (
        <View style={styles.scheduleRow}>
          {['Today · 5:30 PM', 'Tomorrow · 9:00 AM'].map((time) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: selectedTime === time }}
              key={time}
              onPress={() => setSelectedTime(time)}
              style={[styles.timeOption, selectedTime === time && styles.timeOptionSelected]}>
              <Text style={[styles.timeText, selectedTime === time && styles.timeTextSelected]}>
                {time}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Ride options</Text>
        <Text style={styles.sectionNote}>Estimated fares</Text>
      </View>
      {FARES.map((fare) => (
        <View key={fare.name} style={[styles.fareCard, fare.selected && styles.fareCardSelected]}>
          <View style={styles.fareIcon}>
            <Text style={styles.fareIconText}>{fare.name.endsWith('XL') ? 'XL' : 'GO'}</Text>
          </View>
          <View style={styles.fareCopy}>
            <Text style={styles.fareName}>{fare.name}</Text>
            <Text style={styles.fareDetail}>{fare.detail}</Text>
          </View>
          <Text style={styles.farePrice}>{fare.price}</Text>
        </View>
      ))}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Nearby drivers</Text>
        <Text style={styles.sectionNote}>Around you</Text>
      </View>
      <View style={styles.driversCard}>
        {DRIVERS.map((driver, index) => (
          <View key={driver.name}>
            {index > 0 && <View style={styles.divider} />}
            <View style={styles.driverRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{driver.initials}</Text>
              </View>
              <View style={styles.driverCopy}>
                <Text style={styles.driverName}>{driver.name}</Text>
                <Text style={styles.driverDetail}>{driver.car} · ★ {driver.rating}</Text>
              </View>
              <Text style={styles.driverEta}>{driver.eta}</Text>
            </View>
          </View>
        ))}
      </View>

      <Pressable accessibilityRole="button" onPress={prepareRequest} style={styles.requestButton}>
        <Text style={styles.requestButtonText}>
          {schedule ? 'Preview scheduled ride' : 'See ride estimate'}
        </Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={styles.previewNote}>
        {message || 'Preview only · fares and availability are sample data.'}
      </Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: Brand.primaryDark,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  eyebrow: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginTop: 2,
  },
  modeButton: {
    borderWidth: 1,
    borderColor: Brand.line,
    backgroundColor: Brand.white,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
  },
  modeButtonText: {
    color: Brand.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  heading: {
    marginTop: Spacing.two,
    gap: Spacing.one,
  },
  title: {
    color: Brand.ink,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  subtitle: {
    color: Brand.muted,
    fontSize: 15,
  },
  searchCard: {
    backgroundColor: Brand.white,
    borderRadius: 20,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderColor: Brand.line,
  },
  locationRow: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  pickupMarker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Brand.primary,
    marginHorizontal: 3,
  },
  locationCopy: {
    flex: 1,
    gap: 2,
  },
  fieldLabel: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  locationText: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '600',
  },
  changeText: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Brand.line,
    marginVertical: Spacing.two,
  },
  destinationRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  destinationMarker: {
    width: 10,
    height: 10,
    backgroundColor: Brand.accent,
    borderRadius: 2,
    marginHorizontal: 3,
  },
  destinationInput: {
    color: Brand.ink,
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
  suggestions: {
    borderTopWidth: 1,
    borderTopColor: Brand.line,
    paddingTop: Spacing.one,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    minHeight: 42,
  },
  suggestionIcon: {
    color: Brand.muted,
    fontSize: 16,
  },
  suggestionText: {
    color: Brand.ink,
    fontSize: 14,
  },
  rideTypeRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  rideType: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderRadius: 12,
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.line,
  },
  rideTypeSelected: {
    backgroundColor: Brand.primarySoft,
    borderColor: Brand.primary,
  },
  rideTypeText: {
    color: Brand.muted,
    fontSize: 14,
    fontWeight: '600',
  },
  rideTypeTextSelected: {
    color: Brand.primaryDark,
  },
  scheduleRow: {
    gap: Spacing.two,
  },
  timeOption: {
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 12,
    backgroundColor: Brand.white,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  timeOptionSelected: {
    borderColor: Brand.primary,
    backgroundColor: Brand.primarySoft,
  },
  timeText: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  timeTextSelected: {
    color: Brand.primaryDark,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  sectionTitle: {
    color: Brand.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionNote: {
    color: Brand.muted,
    fontSize: 12,
  },
  fareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  fareCardSelected: {
    borderColor: Brand.primary,
  },
  fareIcon: {
    width: 46,
    height: 38,
    backgroundColor: Brand.primarySoft,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fareIconText: {
    color: Brand.primaryDark,
    fontSize: 12,
    fontWeight: '800',
  },
  fareCopy: {
    flex: 1,
    gap: 3,
  },
  fareName: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  fareDetail: {
    color: Brand.muted,
    fontSize: 12,
  },
  farePrice: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  driversCard: {
    backgroundColor: Brand.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.line,
    paddingHorizontal: Spacing.three,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    gap: Spacing.three,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Brand.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Brand.primaryDark,
    fontSize: 12,
    fontWeight: '800',
  },
  driverCopy: {
    flex: 1,
    gap: 3,
  },
  driverName: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  driverDetail: {
    color: Brand.muted,
    fontSize: 12,
  },
  driverEta: {
    color: Brand.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  requestButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    backgroundColor: Brand.primary,
    borderRadius: 16,
    marginTop: Spacing.one,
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
