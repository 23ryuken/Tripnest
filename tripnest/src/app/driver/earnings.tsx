import { Text, View } from 'react-native';

import {
  DriverCard,
  DriverNotice,
  DriverScreen,
  DriverStat,
  driverStyles,
} from '@/components/driver-ui';
import { Brand, Spacing } from '@/constants/theme';

const PAYOUTS = [
  { date: 'May 20–26', amount: '$486.20', status: 'Estimated' },
  { date: 'May 13–19', amount: '$532.80', status: 'Paid' },
  { date: 'May 06–12', amount: '$418.40', status: 'Paid' },
];

export default function DriverEarningsScreen() {
  return (
    <DriverScreen
      eyebrow="DRIVER SPACE"
      title="Earnings"
      subtitle="A clear view of trip totals and payout history.">
      <DriverNotice
        title="Sample earnings only"
        detail="Earnings and payout history will be available after driver verification and payment integration."
        tone="info"
      />
      <DriverCard>
        <Text style={styles.label}>THIS WEEK · SAMPLE</Text>
        <Text style={styles.total}>$486.20</Text>
        <View style={driverStyles.row}>
          <DriverStat label="Trips" value="18" />
          <View style={driverStyles.divider} />
          <DriverStat label="Online hours" value="22.5" />
          <View style={driverStyles.divider} />
          <DriverStat label="Tips" value="$38" />
        </View>
      </DriverCard>
      <Text style={driverStyles.sectionTitle}>Payout history</Text>
      <DriverCard>
        {PAYOUTS.map((payout, index) => (
          <View key={payout.date}>
            {index > 0 && <View style={[driverStyles.divider, styles.separator]} />}
            <View style={styles.payoutRow}>
              <View style={styles.payoutCopy}>
                <Text style={styles.date}>{payout.date}</Text>
                <Text style={styles.status}>{payout.status}</Text>
              </View>
              <Text style={styles.amount}>{payout.amount}</Text>
            </View>
          </View>
        ))}
      </DriverCard>
    </DriverScreen>
  );
}

const styles = {
  label: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '800' as const,
    letterSpacing: 0.8,
  },
  total: {
    color: Brand.ink,
    fontSize: 32,
    fontWeight: '800' as const,
  },
  separator: {
    marginVertical: Spacing.two,
  },
  payoutRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingVertical: Spacing.one,
  },
  payoutCopy: {
    gap: 4,
  },
  date: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '600' as const,
  },
  status: {
    color: Brand.muted,
    fontSize: 12,
  },
  amount: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700' as const,
  },
};
