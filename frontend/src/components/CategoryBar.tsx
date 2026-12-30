import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { categories } from '@/data/sample';
import type { CategoryId } from '@/data/types';
import { colors, fonts, type PressState } from '@/theme';

interface Props { value: CategoryId | null; gutter: number; onChange: (c: CategoryId | null) => void }

export function CategoryBar({ value, gutter, onChange }: Props) {
  const all = [{ id: null, label: 'All', icon: 'grid-outline' as const }, ...categories];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -gutter, flexGrow: 0 }}
      contentContainerStyle={{ paddingHorizontal: gutter, paddingVertical: 4, gap: 8 }}>
      {all.map((c) => {
        const on = value === c.id;
        return (
          <Pressable key={c.label} role="button" aria-pressed={on} onPress={() => onChange(c.id)}
            style={({ hovered }: PressState) => [styles.chip, hovered && { borderColor: colors.ink }, on && styles.on]}>
            <Ionicons aria-hidden name={c.icon} size={18} color={on ? '#fff' : colors.ink} />
            <Text style={[styles.text, on && { color: '#fff' }]}>{c.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff' },
  on: { backgroundColor: colors.ink, borderColor: colors.ink },
  text: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
});
