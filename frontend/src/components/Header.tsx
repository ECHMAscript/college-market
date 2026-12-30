import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, fonts, maxWidth, type PressState } from '@/theme';
import type { Tab } from './BottomTabs';

interface Props {
  phone: boolean;
  gutter: number;
  topInset: number;
  tab: Tab;
  savedCount: number;
  onTab: (t: Tab) => void;
  onSoon: (feature: string) => void;
  /** Only passed on wide screens; elsewhere search sits above the categories. */
  search?: ReactNode;
}

export function Header({ phone, gutter, topInset, tab, savedCount, onTab, onSoon, search }: Props) {
  return (
    <View style={{ backgroundColor: '#fff', paddingTop: topInset }}>
      <View style={[styles.row, { paddingHorizontal: gutter, height: phone ? 56 : 72 }]}>
        <Pressable role="button" aria-label="College Market home" onPress={() => onTab('browse')} style={styles.brand}>
          <Svg width={26} height={24} viewBox="0 0 26 24">
            <Path d="M4 1 L26 12 L4 23 Z" fill={colors.brand} />
            <Path d="M0 0 H5 V24 H0 Z" fill={colors.accent} />
          </Svg>
          <Text style={styles.wordmark}>College Market</Text>
        </Pressable>
        {phone ? (
          <>
            <View style={{ flex: 1 }} />
            <IconButton icon="notifications-outline" label="Notifications" onPress={() => onSoon('Notifications')} />
          </>
        ) : (
          <>
            <View style={styles.search}>{search}</View>
            <NavItem icon={tab === 'saved' ? 'heart' : 'heart-outline'} label={savedCount ? `Saved (${savedCount})` : 'Saved'} active={tab === 'saved'} onPress={() => onTab(tab === 'saved' ? 'browse' : 'saved')} />
            <NavItem icon="chatbubble-outline" label="Messages" onPress={() => onSoon('Messages')} />
            <Pressable role="button" onPress={() => onSoon('Selling an item')} style={({ hovered }: PressState) => [styles.sell, hovered && { backgroundColor: '#FFD566' }]}>
              <Ionicons aria-hidden name="add" size={20} color={colors.ink} />
              <Text style={styles.sellText}>Sell an item</Text>
            </Pressable>
            <IconButton icon="person-circle-outline" label="Your account" onPress={() => onSoon('Your account')} />
          </>
        )}
      </View>
    </View>
  );
}

type IconName = keyof typeof Ionicons.glyphMap;

function NavItem({ icon, label, active, onPress }: { icon: IconName; label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable role="button" aria-pressed={active} onPress={onPress}
      style={({ hovered }: PressState) => [styles.nav, (hovered || active) && { backgroundColor: colors.field }]}>
      <Ionicons aria-hidden name={icon} size={20} color={colors.ink} />
      <Text style={styles.navText}>{label}</Text>
    </Pressable>
  );
}

function IconButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} style={styles.icon}>
      <Ionicons aria-hidden name={icon} size={26} color={colors.ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '100%', maxWidth: maxWidth + 64, alignSelf: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  wordmark: { fontFamily: fonts.varsity, fontSize: 20, color: colors.brand },
  search: { flex: 1, flexDirection: 'row', maxWidth: 560, marginLeft: 24, marginRight: 'auto' },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: 22 },
  navText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  sell: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingLeft: 14, paddingRight: 18, borderRadius: 22, backgroundColor: colors.accent },
  sellText: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
