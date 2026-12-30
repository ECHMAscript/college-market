import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Listing, School } from '@/data/types';
import { formatAge, formatDistance, photoUrl } from '@/lib/format';
import { colors, fonts, pennantColors, type PressState } from '@/theme';

interface Props {
  listing: Listing;
  /** Shown as a tag when listings from several colleges are mixed. */
  school?: School;
  width: number;
  saved: boolean;
  onOpen: () => void;
  onSave: () => void;
  onMessage: () => void;
}

export function ListingCard({ listing: l, school, width, saved, onOpen, onSave, onMessage }: Props) {
  const tag = school && pennantColors[school.pennant % pennantColors.length];
  const compact = width < 220;
  const facts = [l.condition, formatDistance(l.distance), !compact && formatAge(l.hoursAgo)].filter(Boolean).join(' · ');
  return (
    <View style={{ width }}>
      <Pressable role="button" aria-label={`${l.title}, $${l.price}${school ? `, ${school.name}` : ''}`} onPress={onOpen}>
        {({ hovered }: PressState) => (
          <>
            <View style={[styles.photo, { height: Math.round(width * (compact ? 1 : 0.8)) }]}>
              <Image source={photoUrl(l.photoId, 640)} style={{ width: '100%', height: '100%', opacity: hovered ? 0.92 : 1 }} contentFit="cover" transition={150} alt="" />
              {school && tag && <Text style={[styles.tag, { backgroundColor: tag.felt, color: tag.text }]}>{school.shortName}</Text>}
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.price}>${l.price.toLocaleString('en-US')}{l.per && <Text style={styles.per}> / month</Text>}</Text>
              {l.originalPrice && <Text aria-label={`was $${l.originalPrice}`} style={styles.was}>${l.originalPrice}</Text>}
            </View>
            <Text numberOfLines={2} style={[styles.title, hovered && { textDecorationLine: 'underline' }]}>{l.title}</Text>
            <Text numberOfLines={1} style={styles.facts}>{facts}</Text>
          </>
        )}
      </Pressable>
      <View style={styles.seller}>
        {!compact && <View style={styles.avatar}><Text style={styles.initial}>{l.seller.name[0]}</Text></View>}
        <Text numberOfLines={1} style={styles.name}>{l.seller.name}</Text>
        <Ionicons name="checkmark-circle" size={15} color={colors.link} aria-label="Verified student" />
        <Ionicons aria-hidden name="star" size={14} color={colors.star} style={{ marginLeft: compact ? 2 : 6 }} />
        <Text style={styles.rating} aria-label={`Rated ${l.seller.rating.toFixed(1)} from ${l.seller.reviewCount} reviews`}>
          {l.seller.rating.toFixed(1)}{!compact && ` (${l.seller.reviewCount})`}
        </Text>
        {!compact && (
          <Pressable role="button" aria-label={`Message ${l.seller.name}`} onPress={onMessage}
            style={({ hovered }: PressState) => [styles.message, hovered && { backgroundColor: colors.tint }]}>
            <Ionicons aria-hidden name="chatbubble-outline" size={19} color={colors.ink} />
          </Pressable>
        )}
      </View>
      <Pressable role="button" aria-label={`${saved ? 'Unsave' : 'Save'} ${l.title}`} aria-pressed={saved} onPress={onSave} style={styles.save}>
        <View style={styles.saveDot}>
          <Ionicons aria-hidden name={saved ? 'heart' : 'heart-outline'} size={20} color={saved ? colors.heart : colors.ink} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: { borderRadius: 14, overflow: 'hidden', backgroundColor: colors.field },
  tag: { position: 'absolute', left: 10, bottom: 10, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 6, overflow: 'hidden', fontFamily: fonts.varsity, fontSize: 13 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 10 },
  price: { fontFamily: fonts.bold, fontSize: 20, color: colors.ink },
  per: { fontFamily: fonts.medium, fontSize: 14, color: colors.muted },
  was: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, textDecorationLine: 'line-through' },
  title: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 20, color: colors.ink, marginTop: 2 },
  facts: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20, color: colors.muted, marginTop: 2 },
  seller: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 32, marginTop: 4 },
  avatar: { width: 26, height: 26, borderRadius: 13, marginRight: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.tint },
  initial: { fontFamily: fonts.bold, fontSize: 12, color: colors.ink },
  name: { fontFamily: fonts.medium, fontSize: 13, color: colors.body, flexShrink: 1 },
  rating: { fontFamily: fonts.medium, fontSize: 13, color: colors.body },
  message: { width: 44, height: 44, borderRadius: 22, marginLeft: 'auto', alignItems: 'center', justifyContent: 'center' },
  save: { position: 'absolute', top: 4, right: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  saveDot: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
});
