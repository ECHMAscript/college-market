import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabs, type Tab } from '@/components/BottomTabs';
import { CategoryBar } from '@/components/CategoryBar';
import { FilterPanel } from '@/components/FilterPanel';
import { Header } from '@/components/Header';
import { CampusHeader, Hero } from '@/components/Hero';
import { ListingCard } from '@/components/ListingCard';
import { SearchBar } from '@/components/SearchBar';
import { categories, listings } from '@/data/sample';
import { schools } from '@/data/schools';
import type { School } from '@/data/types';
import { applyFilters, emptyFilters, panelFilterCount, type Filters } from '@/lib/filters';
import { breakpoints, colors, fonts, maxWidth } from '@/theme';

export default function Home() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const phone = width < breakpoints.phone;
  const desktop = width >= breakpoints.desktop;
  const gutter = phone ? 16 : 32;

  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [collegeText, setCollegeText] = useState('');
  const [tab, setTab] = useState<Tab>('browse');
  const [saved, setSaved] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [gridWidth, setGridWidth] = useState(0);
  const [notice, setNotice] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const patch = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }));
  // Pages that are not designed yet say so instead of doing nothing.
  const soon = (feature: string) => {
    setNotice(`${feature}: coming soon`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 2500);
  };
  const changeTab = (t: Tab) => {
    setTab(t);
    scroller.current?.scrollTo({ y: 0, animated: false });
  };
  const openCampus = (s: School | null) => {
    patch({ schoolId: s?.id ?? null });
    setCollegeText('');
    scroller.current?.scrollTo({ y: 0, animated: false });
  };
  const toggleSaved = (id: string) =>
    setSaved((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const results = useMemo(
    // Saved listings can come from any college, so that view ignores the open campus.
    () => tab === 'saved'
      ? applyFilters(listings.filter((l) => saved.includes(l.id)), { ...filters, schoolId: null })
      : applyFilters(listings, filters),
    [filters, tab, saved],
  );
  const campus = tab === 'browse' ? schools.find((s) => s.id === filters.schoolId) : undefined;
  const activeCount = panelFilterCount(filters);
  const filtering = activeCount > 0 || filters.query !== '' || filters.category !== null;
  const nothingSaved = tab === 'saved' && saved.length === 0;

  const gap = phone ? 12 : 24;
  const columns = Math.max(width >= 768 ? 3 : 2, Math.floor((gridWidth + gap) / (260 + gap)));
  const cardWidth = Math.floor((gridWidth - gap * (columns - 1)) / columns);
  const category = categories.find((c) => c.id === filters.category)?.label;
  const place = tab === 'saved' ? 'Saved listings'
    : campus ? `${category ?? 'Listings'} at ${campus.shortName}`
    : category ?? 'Listings from every campus';
  const clearFilters = () => setFilters({ ...emptyFilters, sort: filters.sort, schoolId: filters.schoolId });

  const search = <SearchBar value={filters.query} onChange={(query) => patch({ query })} />;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Header phone={phone} gutter={gutter} topInset={insets.top} tab={tab} savedCount={saved.length} onTab={changeTab} onSoon={soon} search={desktop && search} />

      <ScrollView ref={scroller} style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
        {tab === 'browse' && (campus
          ? <CampusHeader school={campus} phone={phone} gutter={gutter} onLeave={() => openCampus(null)} />
          : <Hero schools={schools} text={collegeText} wide={desktop} phone={phone} gutter={gutter} onText={setCollegeText} onPick={openCampus} />)}
        <CategoryBar value={filters.category} gutter={gutter} onChange={(id) => patch({ category: id })} />

        <View style={[styles.page, { paddingHorizontal: gutter, paddingTop: phone ? 16 : 24 }]}>
          {!desktop && <View style={{ flexDirection: 'row', marginBottom: 12 }}>{search}</View>}
          <View>
              <View style={styles.resultsHead}>
                <View style={{ flex: 1 }}>
                  <Text role="heading" aria-level={2} style={[styles.h2, phone && { fontSize: 20 }]}>{place}</Text>
                  <Text aria-live="polite" style={styles.count}>
                    {results.length} {results.length === 1 ? 'listing' : 'listings'} · Sample data
                  </Text>
                </View>
                {filtering && (
                  <Pressable role="button" onPress={clearFilters} style={styles.textButton}>
                    <Text style={styles.link}>Clear all</Text>
                  </Pressable>
                )}
                  <Pressable role="button" onPress={() => setSheetOpen(true)} style={styles.filterButton}>
                    <Ionicons aria-hidden name="options-outline" size={18} color={colors.ink} />
                    <Text style={styles.filterText}>{activeCount ? `Filters (${activeCount})` : 'Filters'}</Text>
                  </Pressable>
              </View>

              <View onLayout={(e) => setGridWidth(e.nativeEvent.layout.width)} style={[styles.grid, { columnGap: gap, rowGap: phone ? 20 : 28 }]}>
                {gridWidth > 0 && results.map((l) => (
                  <ListingCard key={l.id} listing={l} school={campus ? undefined : schools.find((s) => s.id === l.schoolId)} width={cardWidth} saved={saved.includes(l.id)}
                    onOpen={() => soon('Listing details')} onSave={() => toggleSaved(l.id)} onMessage={() => soon('Messages')} />
                ))}
              </View>

              {results.length === 0 && (
                <View style={styles.empty}>
                  <Text style={styles.emptyTitle}>{nothingSaved ? 'Nothing saved yet' : 'No listings match'}</Text>
                  <Text style={styles.emptyText}>
                    {nothingSaved ? 'Tap the heart on a listing to keep it here.' : 'Try a different search or remove a filter.'}
                  </Text>
                  <Pressable role="button" onPress={() => (nothingSaved ? changeTab('browse') : clearFilters())} style={styles.primary}>
                    <Text style={styles.primaryText}>{nothingSaved ? 'Browse listings' : 'Clear all filters'}</Text>
                  </Pressable>
                </View>
              )}
          </View>
        </View>

        <View style={[styles.footer, { paddingHorizontal: gutter }]}>
          <Text style={styles.footerText}>
            College Market is an independent student project in preview. Listings and sellers shown are samples. Not affiliated with or endorsed by any college named here. Photos from Unsplash.
          </Text>
        </View>
      </ScrollView>

      {notice !== '' && (
        <View style={[styles.toastWrap, { bottom: (phone ? 76 : 28) + insets.bottom }]}>
          <Text role="status" style={styles.toast}>{notice}</Text>
        </View>
      )}
      {phone && <BottomTabs tab={tab} bottomInset={insets.bottom} onTab={changeTab} onSoon={soon} />}

      <Modal visible={sheetOpen} transparent animationType={phone ? 'slide' : 'fade'} onRequestClose={() => setSheetOpen(false)}>
        <View style={[styles.sheetWrap, !phone && styles.drawerWrap]}>
          <Pressable aria-label="Close filters" role="button" style={styles.backdrop} onPress={() => setSheetOpen(false)} />
          <View style={phone ? [styles.sheet, { maxHeight: height * 0.88 }] : styles.drawer}>
            <View style={styles.sheetHead}>
              <Text role="heading" aria-level={2} style={styles.h2}>Filters</Text>
              <Pressable role="button" aria-label="Close" onPress={() => setSheetOpen(false)} style={styles.close}>
                <Ionicons aria-hidden name="close" size={24} color={colors.ink} />
              </Pressable>
            </View>
            <ScrollView style={{ flexShrink: 1, flexGrow: phone ? 0 : 1 }} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
              <FilterPanel filters={filters} onChange={patch} />
            </ScrollView>
            <View style={[styles.sheetFoot, { paddingBottom: 12 + insets.bottom }]}>
              <Pressable role="button" style={[styles.primary, { alignSelf: 'stretch', marginTop: 0 }]} onPress={() => setSheetOpen(false)}>
                <Text style={styles.primaryText}>Show {results.length} {results.length === 1 ? 'listing' : 'listings'}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: maxWidth + 64, alignSelf: 'center', paddingBottom: 48 },
  resultsHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  h2: { fontFamily: fonts.bold, fontSize: 24, color: colors.ink },
  count: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, marginTop: 2 },
  textButton: { height: 44, paddingHorizontal: 8, justifyContent: 'center' },
  link: { fontFamily: fonts.semibold, fontSize: 15, color: colors.link },
  filterButton: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: colors.line },
  filterText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', width: '100%' },
  empty: { alignItems: 'center', paddingVertical: 56, gap: 6 },
  emptyTitle: { fontFamily: fonts.bold, fontSize: 22, color: colors.ink },
  emptyText: { fontFamily: fonts.regular, fontSize: 16, color: colors.body, textAlign: 'center' },
  primary: { height: 48, paddingHorizontal: 24, marginTop: 14, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.brand },
  primaryText: { fontFamily: fonts.bold, fontSize: 16, color: '#fff' },
  footer: { backgroundColor: colors.brandDeep, paddingVertical: 24 },
  footerText: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21, color: '#D5E8E0', width: '100%', maxWidth, alignSelf: 'center' },
  toastWrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', pointerEvents: 'none' },
  toast: { fontFamily: fonts.semibold, fontSize: 15, color: '#fff', backgroundColor: colors.ink, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 22, overflow: 'hidden' },
  sheetWrap: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFill as object, backgroundColor: 'rgba(12,36,30,0.5)' },
  sheet: { width: '100%', maxWidth: 640, alignSelf: 'center', backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  drawerWrap: { flexDirection: 'row', justifyContent: 'flex-end' },
  drawer: { width: 400, maxWidth: '100%', height: '100%', backgroundColor: '#fff' },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 20, paddingRight: 8, paddingTop: 8 },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  sheetFoot: { paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.line },
});
