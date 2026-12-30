import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { categories } from '@/data/sample';
import type { CategoryId } from '@/data/types';
import { colors, fonts, type PressState } from '@/theme';

interface Props { value: CategoryId | null; gutter: number; onChange: (c: CategoryId | null) => void }

export function CategoryBar({ value, gutter, onChange }: Props) {
  const all = [{ id: null, label: 'Everything', icon: 'grid-outline' as const }, ...categories];
  return (
    <View style={styles.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}
        contentContainerStyle={{ paddingHorizontal: gutter - 12, flexGrow: 1, justifyContent: 'space-between', maxWidth: 1424, marginHorizontal: 'auto' }}>
        {all.map((c) => {
          const on = value === c.id;
          return (
            <Pressable key={c.label} role="button" aria-pressed={on} onPress={() => onChange(c.id)}
              style={({ hovered }: PressState) => [styles.tab, hovered && { backgroundColor: colors.field }, on && { borderBottomColor: colors.brand }]}>
              <Ionicons aria-hidden name={c.icon} size={24} color={on ? colors.brand : colors.muted} />
              <Text style={[styles.text, on && { color: colors.brand, fontFamily: fonts.bold }]}>{c.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderBottomWidth: 1, borderBottomColor: colors.line },
  tab: { minWidth: 84, height: 74, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', gap: 5, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  text: { fontFamily: fonts.medium, fontSize: 14, color: colors.body },
});
