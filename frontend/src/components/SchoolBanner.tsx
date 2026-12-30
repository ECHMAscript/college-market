import { Image } from 'expo-image';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { School } from '@/data/types';
import { photoUrl } from '@/lib/format';
import { fonts, maxWidth } from '@/theme';
import { Pennant } from './Pennant';

export function SchoolBanner({ school, phone, gutter }: { school: School; phone: boolean; gutter: number }) {
  const color = school.colors.onPrimary;
  // Text lines up with the page column; the photo runs to the screen edge.
  const inset = Math.max(0, (useWindowDimensions().width - maxWidth - 64) / 2);
  const pennant = phone ? 136 : 300;
  return (
    <View style={{ backgroundColor: school.colors.primary }}>
      <View style={[styles.row, { height: phone ? 148 : 212, paddingLeft: gutter + inset }]}>
        <View style={[styles.copy, { paddingRight: phone ? 30 : 150 }]}>
          <Text role="heading" aria-level={1} style={[styles.title, { color, fontSize: phone ? 25 : 44, lineHeight: phone ? 28 : 48 }]}>
            {school.name}
          </Text>
          <Text style={[styles.sub, { color, fontSize: phone ? 14 : 18, lineHeight: phone ? 19 : 26 }]}>
            {phone ? 'Verified students only' : `Buy, sell and find roommates. Everyone here has a verified ${school.emailDomain} email.`}
          </Text>
        </View>
        <View style={{ width: phone ? '40%' : '44%' }}>
          <Image source={photoUrl(school.photoId, 1200)} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="center" alt="Students' walkway under autumn trees" />
          <View style={{ position: 'absolute', left: phone ? -22 : -110, bottom: phone ? 12 : 28 }}>
            <Pennant school={school} width={pennant} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', width: '100%', overflow: 'hidden' },
  copy: { flex: 1, justifyContent: 'center', gap: 8 },
  title: { fontFamily: fonts.title },
  sub: { fontFamily: fonts.medium },
});
