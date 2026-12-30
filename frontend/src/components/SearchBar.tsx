import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, fonts } from '@/theme';

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.box}>
      <Ionicons aria-hidden name="search" size={20} color={colors.muted} />
      <TextInput
        value={value} onChangeText={onChange} style={styles.input} inputMode="search" returnKeyType="search"
        placeholder="Search textbooks, desks, bikes" placeholderTextColor={colors.muted} aria-label="Search listings"
      />
      {value !== '' && (
        <Pressable role="button" aria-label="Clear search" onPress={() => onChange('')} style={styles.clear}>
          <Ionicons aria-hidden name="close-circle" size={20} color={colors.muted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, height: 46, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 16, borderRadius: 23, backgroundColor: colors.field },
  input: { flex: 1, minWidth: 0, height: 46, paddingRight: 12, borderRadius: 8, fontSize: 16, fontFamily: fonts.regular, color: colors.ink },
  clear: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
