import { Text, View } from 'react-native';

import {
  DriverCard,
  DriverNotice,
  DriverScreen,
  driverStyles,
} from '@/components/driver-ui';
import { Brand } from '@/constants/theme';

const TRIPS = [
  { status: 'SCHEDULED', passenger: 'Jamie W.', route: 'Parkside → City Airport', time: 'Tomorrow · 9:00 AM' },
  { status: 'COMPLETED', passenger: 'Morgan L.', route: 'Old Town → Central Station', time: 'Monday · 4:20 PM' },
  { status: 'COMPLETED', passenger: 'Taylor S.', route: 'Riverside → Market Square', time: 'Sunday · 11:10 AM' },
];

export default function DriverTripsScreen() {
  return (
    <DriverScreen
      eyebrow="DRIVER SPACE"
      title="Your trips"
      subtitle="Review upcoming scheduled trips and your completed rides.">
      <DriverNotice
        title="Sample trip list"
        detail="These trips are illustrative and are not assigned to a real driver account."
        tone="info"
      />
      {TRIPS.map((trip) => (
        <DriverCard key={`${trip.passenger}-${trip.time}`}>
          <View style={styles.row}>
            <Text style={[styles.status, trip.status === 'SCHEDULED' && styles.scheduled]}>
              {trip.status}
            </Text>
            <Text style={styles.time}>{trip.time}</Text>
          </View>
          <Text style={styles.passenger}>{trip.passenger}</Text>
          <Text style={driverStyles.body}>{trip.route}</Text>
        </DriverCard>
      ))}
    </DriverScreen>
  );
}

const styles = {
  row: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  status: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '800' as const,
    letterSpacing: 0.8,
  },
  scheduled: {
    color: Brand.primary,
  },
  time: {
    color: Brand.muted,
    fontSize: 11,
  },
  passenger: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700' as const,
  },
};
