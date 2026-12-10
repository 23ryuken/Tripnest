import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  DriverCard,
  DriverNotice,
  DriverScreen,
  driverStyles,
} from '@/components/driver-ui';
import { Brand, Spacing } from '@/constants/theme';

export default function DriverRequestsScreen() {
  const [showRequest, setShowRequest] = useState(true);

  return (
    <DriverScreen
      eyebrow="DRIVER SPACE"
      title="Ride requests"
      subtitle="Nearby requests will appear here when you are approved and online.">
      <DriverNotice
        title="Accepting rides is locked"
        detail="Driver verification must be approved before ride requests can be accepted. This sample request is not live."
      />

      {showRequest ? (
        <DriverCard>
          <View style={styles.row}>
            <Text style={styles.tag}>SAMPLE REQUEST</Text>
            <Text style={styles.estimate}>$16.40</Text>
          </View>
          <View style={styles.trip}>
            <View style={styles.stops}>
              <View style={styles.pickup} />
              <View style={styles.line} />
              <View style={styles.dropoff} />
            </View>
            <View style={styles.addresses}>
              <Text style={styles.address}>Parkside Apartments</Text>
              <Text style={styles.distance}>2.1 mi · 8 min to pickup</Text>
              <Text style={styles.address}>Central Station</Text>
              <Text style={styles.distance}>6.4 mi · 19 min trip</Text>
            </View>
          </View>
          <View style={driverStyles.row}>
            <Pressable
              accessibilityRole="button"
              disabled
              style={[driverStyles.primaryButton, driverStyles.disabledButton, styles.flexButton]}>
              <Text style={[driverStyles.primaryButtonText, driverStyles.disabledButtonText]}>
                Verify to accept
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowRequest(false)}
              style={driverStyles.secondaryButton}>
              <Text style={driverStyles.secondaryButtonText}>Dismiss</Text>
            </Pressable>
          </View>
        </DriverCard>
      ) : (
        <DriverCard>
          <Text style={styles.emptyTitle}>No requests to show</Text>
          <Text style={driverStyles.body}>Sample request dismissed. Live dispatch is not connected.</Text>
        </DriverCard>
      )}
    </DriverScreen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    color: Brand.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  estimate: {
    color: Brand.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  trip: {
    flexDirection: 'row',
    gap: Spacing.three,
    minHeight: 112,
  },
  stops: {
    alignItems: 'center',
    paddingVertical: Spacing.one,
    width: 14,
  },
  pickup: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: Brand.primary,
  },
  line: {
    flex: 1,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderColor: Brand.line,
  },
  dropoff: {
    width: 9,
    height: 9,
    borderRadius: 2,
    backgroundColor: Brand.accent,
  },
  addresses: {
    flex: 1,
    justifyContent: 'space-between',
  },
  address: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  distance: {
    color: Brand.muted,
    fontSize: 12,
  },
  flexButton: {
    flex: 1,
  },
  emptyTitle: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700',
  },
});
