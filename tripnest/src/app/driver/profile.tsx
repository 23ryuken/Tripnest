import { Text, View } from 'react-native';

import {
  DriverCard,
  DriverNotice,
  DriverScreen,
  driverStyles,
} from '@/components/driver-ui';
import { Brand, Spacing } from '@/constants/theme';

const REQUIREMENTS = [
  { title: 'Personal information', detail: 'Name, contact details, and date of birth', status: 'To complete' },
  { title: 'Driving licence', detail: 'Valid licence for your operating region', status: 'Not submitted' },
  { title: 'Identity verification', detail: 'Government-issued photo identification', status: 'Not submitted' },
  { title: 'Vehicle details', detail: 'Registration, make, model, and year', status: 'Not submitted' },
  { title: 'Insurance', detail: 'Current vehicle insurance documents', status: 'Not submitted' },
];

export default function DriverProfileScreen() {
  return (
    <DriverScreen
      eyebrow="DRIVER SPACE"
      title="Driver profile"
      subtitle="Complete verification before going online or receiving real trips.">
      <DriverNotice
        title="Verification pending"
        detail="Driver onboarding and document review are not connected to a verification service yet. No real rides can be accepted."
      />
      <DriverCard>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>AJ</Text>
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.name}>Alex Johnson</Text>
            <Text style={styles.email}>Driver profile · Sample account</Text>
          </View>
        </View>
      </DriverCard>
      <Text style={driverStyles.sectionTitle}>Verification checklist</Text>
      <DriverCard>
        {REQUIREMENTS.map((item, index) => (
          <View key={item.title}>
            {index > 0 && <View style={[driverStyles.divider, styles.separator]} />}
            <View style={styles.requirementRow}>
              <View style={styles.requirementCopy}>
                <Text style={styles.requirementTitle}>{item.title}</Text>
                <Text style={styles.detail}>{item.detail}</Text>
              </View>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          </View>
        ))}
      </DriverCard>
      <Text style={styles.footnote}>
        Verification requirements vary by location. This checklist is a frontend preview, not a document submission.
      </Text>
    </DriverScreen>
  );
}

const styles = {
  profileRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: Spacing.three,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Brand.primarySoft,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  initials: {
    color: Brand.primaryDark,
    fontSize: 14,
    fontWeight: '800' as const,
  },
  profileCopy: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: Brand.ink,
    fontSize: 15,
    fontWeight: '700' as const,
  },
  email: {
    color: Brand.muted,
    fontSize: 12,
  },
  separator: {
    marginVertical: Spacing.two,
  },
  requirementRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: Spacing.two,
    minHeight: 52,
  },
  requirementCopy: {
    flex: 1,
    gap: 3,
  },
  requirementTitle: {
    color: Brand.ink,
    fontSize: 13,
    fontWeight: '600' as const,
  },
  detail: {
    color: Brand.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  status: {
    color: Brand.muted,
    fontSize: 10,
    fontWeight: '700' as const,
  },
  footnote: {
    color: Brand.muted,
    fontSize: 12,
    lineHeight: 18,
  },
};
