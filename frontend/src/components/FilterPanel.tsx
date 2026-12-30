import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Condition } from '@/data/types';
import type { Filters, Sort } from '@/lib/filters';
import { colors, fonts, type PressState } from '@/theme';

const sorts: [Sort, string][] = [['newest', 'Newest'], ['priceLow', 'Lowest price'], ['priceHigh', 'Highest price'], ['rating', 'Top-rated sellers']];
const conditions: Condition[] = ['New', 'Like new', 'Good', 'Fair'];
const distances: [number | null, string][] = [[null, 'Any'], [0, 'On campus'], [2, '2 mi'], [5, '5 mi']];
const ages: [number | null, string][] = [[null, 'Any time'], [24, '24 hours'], [168, '7 days'], [720, '30 days']];

interface Props { filters: Filters; onChange: (patch: Partial<Filters>) => void }

export function FilterPanel({ filters: f, onChange }: Props) {
  const digits = (v: string) => v.replace(/\D/g, '').slice(0, 6);
  const toggle = (c: Condition) =>
    onChange({ conditions: f.conditions.includes(c) ? f.conditions.filter((x) => x !== c) : [...f.conditions, c] });
  return (
    <View style={{ gap: 24 }}>
      <Section title="Sort by">
        {sorts.map(([id, label]) => <Option key={id} label={label} on={f.sort === id} onPress={() => onChange({ sort: id })} />)}
      </Section>
      <Section title="Price">
        <PriceInput label="Minimum price" placeholder="Min" value={f.minPrice} onChange={(v) => onChange({ minPrice: digits(v) })} />
        <PriceInput label="Maximum price" placeholder="Max" value={f.maxPrice} onChange={(v) => onChange({ maxPrice: digits(v) })} />
      </Section>
      <Section title="Condition">
        {conditions.map((c) => <Option key={c} label={c} multi on={f.conditions.includes(c)} onPress={() => toggle(c)} />)}
      </Section>
      <Section title="Pickup distance">
        {distances.map(([v, label]) => <Option key={label} label={label} on={f.maxDistance === v} onPress={() => onChange({ maxDistance: v })} />)}
      </Section>
      <Section title="Posted within">
        {ages.map(([v, label]) => <Option key={label} label={label} on={f.maxHours === v} onPress={() => onChange({ maxHours: v })} />)}
      </Section>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View role="group" aria-label={title} style={{ gap: 10 }}>
      <Text style={styles.heading}>{title}</Text>
      <View style={styles.options}>{children}</View>
    </View>
  );
}

function Option({ label, on, multi, onPress }: { label: string; on: boolean; multi?: boolean; onPress: () => void }) {
  return (
    <Pressable role={multi ? 'checkbox' : 'radio'} aria-checked={on} onPress={onPress}
      style={({ hovered }: PressState) => [styles.option, hovered && { borderColor: colors.ink }, on && styles.on]}>
      {multi && on && <Ionicons aria-hidden name="checkmark" size={16} color={colors.ink} />}
      <Text style={[styles.optionText, on && { fontFamily: fonts.bold, color: colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

function PriceInput({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.price}>
      <Text style={styles.optionText}>$</Text>
      <TextInput aria-label={label} placeholder={placeholder} placeholderTextColor={colors.muted} inputMode="numeric"
        value={value} onChangeText={onChange} style={styles.priceInput} />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 40, paddingHorizontal: 13, borderRadius: 10, borderWidth: 1, borderColor: colors.line },
  on: { backgroundColor: colors.tint, borderColor: colors.brand },
  optionText: { fontFamily: fonts.medium, fontSize: 14, color: colors.body },
  price: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 4, height: 44, paddingLeft: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.line },
  priceInput: { flex: 1, minWidth: 0, height: 42, borderRadius: 8, fontFamily: fonts.medium, fontSize: 16, color: colors.ink },
});
