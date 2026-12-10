import type { ReactNode } from 'react';
import { Link } from 'expo-router';
import type { Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';

export function DriverScreen({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.four }]}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </ScrollView>
  );
}

export function DriverCard({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function DriverAction({
  href,
  title,
  detail,
}: {
  href: Href;
  title: string;
  detail: string;
}) {
  return (
    <Link href={href} asChild>
      <Pressable style={styles.action}>
        <View style={styles.actionCopy}>
          <Text style={styles.actionTitle}>{title}</Text>
          <Text style={styles.actionDetail}>{detail}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    </Link>
  );
}

export function DriverNotice({
  title,
  detail,
  tone = 'warning',
}: {
  title: string;
  detail: string;
  tone?: 'warning' | 'info';
}) {
  return (
    <View style={[styles.notice, tone === 'info' && styles.infoNotice]}>
      <Text style={[styles.noticeTitle, tone === 'info' && styles.infoText]}>{title}</Text>
      <Text style={[styles.noticeDetail, tone === 'info' && styles.infoText]}>{detail}</Text>
    </View>
  );
}

export function DriverStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export const driverStyles = StyleSheet.create({
  sectionTitle: {
    color: Brand.ink,
    fontSize: 17,
    fontWeight: '700',
    marginTop: Spacing.one,
  },
  body: {
    color: Brand.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: Brand.primary,
    borderRadius: 13,
    paddingVertical: Spacing.three,
  },
  primaryButtonText: {
    color: Brand.white,
    fontSize: 14,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: Brand.line,
  },
  disabledButtonText: {
    color: Brand.muted,
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: Brand.surface,
    borderRadius: 12,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  secondaryButtonText: {
    color: Brand.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Brand.line,
  },
});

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
    paddingBottom: 80,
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
  card: {
    backgroundColor: Brand.white,
    borderColor: Brand.line,
    borderWidth: 1,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: Brand.white,
    borderColor: Brand.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
  },
  actionCopy: {
    flex: 1,
    gap: 4,
  },
  actionTitle: {
    color: Brand.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  actionDetail: {
    color: Brand.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  chevron: {
    color: Brand.muted,
    fontSize: 24,
  },
  notice: {
    backgroundColor: '#FFF4E4',
    borderRadius: 14,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  infoNotice: {
    backgroundColor: Brand.primarySoft,
  },
  noticeTitle: {
    color: '#794C0B',
    fontSize: 14,
    fontWeight: '700',
  },
  noticeDetail: {
    color: '#794C0B',
    fontSize: 12,
    lineHeight: 18,
  },
  infoText: {
    color: Brand.primaryDark,
  },
  stat: {
    flex: 1,
    gap: 4,
  },
  statValue: {
    color: Brand.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: Brand.muted,
    fontSize: 11,
  },
});
