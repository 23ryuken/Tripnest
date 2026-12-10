import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { Brand, Spacing } from '@/constants/theme';

const CHIPS = [
  { label: 'Home', highlighted: false },
  { label: 'Work', highlighted: false },
  { label: 'Schedule a ride', highlighted: true },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Placeholder for the map. Real maps come in Milestone 4. */}
      <View style={styles.map} />

      {/* Temporary development link, so you can still reach the login screen */}
      <Link href="/login" style={styles.devLink}>
        <Text style={styles.devLinkText}>Go to login</Text>
      </Link>

      {/* Bottom sheet, sitting on top of the map */}
      <View style={styles.sheet}>
        <Text style={styles.title}>Where to?</Text>

        {/* A Pressable, not a TextInput: tapping it will open a search screen later */}
        <Pressable style={styles.searchField}>
          <View style={styles.searchDot} />
          <Text style={styles.searchText}>Search destination</Text>
        </Pressable>

        <View style={styles.chipRow}>
          {CHIPS.map((chip) => (
            <Pressable
              key={chip.label}
              style={[styles.chip, chip.highlighted && styles.chipHighlighted]}>
              <Text style={[styles.chipText, chip.highlighted && styles.chipTextHighlighted]}>
                {chip.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Brand.primarySoft,
  },
  devLink: {
    position: 'absolute',
    top: Spacing.six,
    left: Spacing.four,
  },
  devLinkText: {
    color: Brand.primaryDark,
    fontWeight: 'bold',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Brand.white,
    padding: Spacing.four,
    paddingBottom: Spacing.five,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    gap: Spacing.three,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Brand.ink,
  },
  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: Brand.surface,
    borderRadius: 16,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  searchDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Brand.primary,
  },
  searchText: {
    fontSize: 16,
    color: Brand.muted,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  chip: {
    backgroundColor: Brand.surface,
    borderRadius: 999,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  chipHighlighted: {
    backgroundColor: Brand.primarySoft,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Brand.ink,
  },
  chipTextHighlighted: {
    color: Brand.primaryDark,
  },
});