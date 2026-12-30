import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { School } from '@/data/types';
import { emailDomain, findSchools } from '@/lib/schools';
import { colors, fonts, maxWidth, type PressState } from '@/theme';
import { Pennant } from './Pennant';

interface Props {
  schools: School[];
  text: string;
  wide: boolean;
  phone: boolean;
  gutter: number;
  onText: (t: string) => void;
  onPick: (s: School) => void;
}

const tilts = [-6, 4, 3, -5, -3, 6, 5, -4];

/** Typing a college or a student email narrows the wall of pennants; picking one opens that campus. */
export function Hero({ schools, text, wide, phone, gutter, onText, onPick }: Props) {
  const matches = findSchools(text, schools);
  const domain = emailDomain(text);
  const pennantWidth = phone ? 150 : 190;

  let hint = 'Your posts go to the college your email belongs to.';
  if (domain && matches[0]) hint = `That email belongs to ${matches[0].name}.`;
  else if (domain?.endsWith('.edu')) hint = `Nobody from ${domain} has joined yet. The first student to sign up opens that campus.`;
  else if (domain) hint = 'That is not a .edu address. Use your school email.';
  else if (matches.length === 0 && !text.includes('@')) hint = 'No college by that name yet. The first student to sign up opens it.';

  const wall = matches.map((s, i) => (
    <Pressable key={s.id} role="button" aria-label={`Open ${s.name}`} onPress={() => onPick(s)}
      style={({ hovered }: PressState) => hovered && { transform: [{ scale: 1.05 }] }}>
      <Pennant school={s} width={pennantWidth} tilt={tilts[i % tilts.length]} />
    </Pressable>
  ));

  return (
    <View style={{ backgroundColor: colors.brand }}>
      <View style={[styles.row, wide && styles.rowWide, { paddingHorizontal: gutter, paddingVertical: phone ? 24 : 28 }]}>
        <View style={[wide && { flex: 1 }, { gap: phone ? 14 : 20 }]}>
          <Text role="heading" aria-level={1} style={[styles.title, { fontSize: phone ? 29 : 46, lineHeight: phone ? 36 : 56 }]}>
            The student market on every campus
          </Text>
          <View style={styles.finder}>
            <Ionicons aria-hidden name="school-outline" size={22} color={colors.muted} />
            <TextInput value={text} onChangeText={onText} onSubmitEditing={() => matches[0] && text.trim() !== '' && onPick(matches[0])}
              aria-label="Find your college" placeholder="College name or school email" placeholderTextColor={colors.muted}
              autoCapitalize="none" autoCorrect={false} autoComplete="off" inputMode="email" style={styles.input} />
            {text !== '' && (
              <Pressable role="button" aria-label="Clear college" onPress={() => onText('')} style={styles.clear}>
                <Ionicons aria-hidden name="close-circle" size={20} color={colors.muted} />
              </Pressable>
            )}
          </View>
          <Text aria-live="polite" style={styles.hint}>{hint}</Text>
        </View>
        {wide ? (
          <View style={styles.wall}>{wall}</View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled"
            style={{ marginHorizontal: -gutter, flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: gutter, paddingVertical: 10, gap: 10 }}>
            {wall}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

/** Replaces the hero once a campus is open. */
export function CampusHeader({ school, phone, gutter, onLeave }: { school: School; phone: boolean; gutter: number; onLeave: () => void }) {
  return (
    <View style={{ backgroundColor: colors.brand }}>
      <View style={[styles.row, styles.campus, { paddingHorizontal: gutter, gap: phone ? 14 : 28 }]}>
        <Pennant school={school} width={phone ? 112 : 230} tilt={-4} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text role="heading" aria-level={1} style={[styles.title, { fontSize: phone ? 19 : 34, lineHeight: phone ? 25 : 42 }]}>{school.name}</Text>
          <Pressable role="button" onPress={onLeave} style={styles.leave}>
            <Ionicons aria-hidden name="arrow-back" size={18} color={colors.accent} />
            <Text style={styles.leaveText}>All colleges</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', maxWidth: maxWidth + 64, alignSelf: 'center', gap: 10 },
  rowWide: { flexDirection: 'row', alignItems: 'center', gap: 56 },
  title: { fontFamily: fonts.varsity, color: '#fff' },
  finder: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 56, maxWidth: 520, paddingLeft: 18, borderRadius: 12, backgroundColor: '#fff' },
  input: { flex: 1, minWidth: 0, height: 56, borderRadius: 8, fontFamily: fonts.medium, fontSize: 17, color: colors.ink },
  clear: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  hint: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 22, color: '#D5E8E0', maxWidth: 520 },
  wall: { width: '46%', maxWidth: 620, minHeight: 270, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', justifyContent: 'center', columnGap: 14, rowGap: 8 },
  campus: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20 },
  leave: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, alignSelf: 'flex-start' },
  leaveText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.accent },
});
