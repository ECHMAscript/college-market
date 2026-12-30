import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '@/theme';

export type Tab = 'browse' | 'saved';

interface Props { tab: Tab; bottomInset: number; onTab: (t: Tab) => void; onSoon: (feature: string) => void }

export function BottomTabs({ tab, bottomInset, onTab, onSoon }: Props) {
  const items = [
    { label: 'Browse', icon: 'storefront', active: tab === 'browse', press: () => onTab('browse') },
    { label: 'Saved', icon: 'heart', active: tab === 'saved', press: () => onTab('saved') },
    { label: 'Sell', icon: 'add', sell: true, press: () => onSoon('Selling an item') },
    { label: 'Messages', icon: 'chatbubble', press: () => onSoon('Messages') },
    { label: 'Account', icon: 'person', press: () => onSoon('Your account') },
  ] as const;
  return (
    <View role="navigation" style={[styles.bar, { paddingBottom: bottomInset }]}>
      {items.map((i) => {
        const active = 'active' in i && i.active;
        const color = active ? colors.brand : colors.muted;
        return (
          <Pressable key={i.label} role="button" aria-label={i.label} aria-pressed={active} onPress={i.press} style={styles.item}>
            {'sell' in i ? (
              <View style={styles.sell}><Ionicons aria-hidden name="add" size={24} color={colors.ink} /></View>
            ) : (
              <Ionicons aria-hidden name={active ? i.icon : `${i.icon as 'heart'}-outline`} size={24} color={color} />
            )}
            <Text style={[styles.label, { color, fontFamily: active ? fonts.bold : fonts.medium }]}>{i.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.line },
  item: { flex: 1, height: 60, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { fontSize: 12 },
  sell: { width: 40, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent },
});
