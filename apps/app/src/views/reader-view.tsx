import { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { colors, space, typeSize, touch } from "design-system";
import type { Annotation, BookListItem, BookLines, BookMeta, BookPage, DeckCoverage, SearchHit, SolveResponse } from "contracts";
import { api } from "@/src/api";
import { flushEvents, track, useSession, useTheme } from "@/src/session";
import { PageStage } from "@/src/components/reader/page-stage";
import { TranscriptView } from "@/src/components/reader/transcript-view";
import { AskComposer, DeckPanel, LocateBar, StepList, StepPlayer } from "@/src/components/reader/reader-tools";
import { AnnotationList, ProgressPanel, StudyPanel, TutorPanel } from "@/src/components/reader/reader-study";

const TABS = ["Page", "Transcript", "Study", "Steps", "Deck", "Tutor", "Progress", "Spots"] as const;
type Tab = (typeof TABS)[number];

export function ReaderView() {
  const params = useLocalSearchParams<{ page?: string; book?: string }>();
  const theme = useTheme();
  const session = useSession();
  const palette = colors(theme);
  const scroller = useRef<ScrollView>(null);
  const [tab, setTab] = useState<Tab>("Page");
  const [books, setBooks] = useState<BookListItem[]>([]);
  const [book, setBook] = useState<string | undefined>(params.book);
  const [meta, setMeta] = useState<BookMeta | null>(null);
  const [page, setPage] = useState(Number(params.page ?? 1) || 1);
  const [pageData, setPageData] = useState<BookPage | null>(null);
  const [map, setMap] = useState<BookLines | null>(null);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [coverage, setCoverage] = useState<DeckCoverage[]>([]);
  const [searchText, setSearchText] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [ringId, setRingId] = useState<string | null>(null);
  const [quote, setQuote] = useState("");
  const [solve, setSolve] = useState<SolveResponse | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.books().then((found) => {
      setBooks(found.items);
      if (!book) setBook(found.default ?? found.items[0]?.id);
    }).catch(() => setError("Shelf unavailable"));
  }, [book]);

  useEffect(() => {
    let alive = true;
    api.bookMeta(book).then((found) => { if (alive) setMeta(found); }).catch(() => { if (alive) setMeta(null); });
    return () => { alive = false; };
  }, [book]);

  const reloadAnnotations = useCallback(async () => {
    try {
      const found = await api.annotations(session, book);
      setAnnotations(found.items);
    } catch {
      setAnnotations([]);
    }
  }, [session, book]);

  useEffect(() => {
    let alive = true;
    setError(null);
    setRingId(null);
    Promise.all([
      api.bookPage(page, book),
      api.bookLines(page, book),
    ]).then(async ([foundPage, foundLines]) => {
      if (!alive) return;
      setPageData(foundPage);
      setMap(foundLines);
      await flushEvents();
      await reloadAnnotations();
    }).catch(() => { if (alive) setError("Page unavailable"); });
    track({ verb: "page_view", page, section: pageData?.section ?? undefined });
    return () => { alive = false; };
  }, [page, book, reloadAnnotations]);

  async function search() {
    if (searchText.length < 2) return;
    try {
      const found = await api.bookSearch(searchText, book);
      setHits(found.items);
      track({ verb: "search", page, object: searchText });
    } catch {
      setHits([]);
    }
  }

  function gotoPage(next: number) {
    const bounded = Math.max(1, Math.min(next, meta?.page_count ?? next));
    setPage(bounded);
    router.setParams({ page: String(bounded) });
  }

  function openBook(id: string) {
    setBook(id);
    setPage(1);
    router.setParams({ book: id, page: "1" });
  }

  async function pin(x: number, y: number) {
    const id = `spot-${Date.now().toString(36)}`;
    track({
      verb: "spot_create", page, section: pageData?.section_id ?? undefined, object: id,
      payload: { x, y, kind: "equation", book, createdAt: Date.now() },
    });
    await flushEvents();
    await reloadAnnotations();
    setTab("Spots");
  }

  async function removeSpot(id: string) {
    track({ verb: "spot_delete", page, object: id });
    await flushEvents();
    await reloadAnnotations();
  }

  function locateHit(hitPage: number, lineId?: string) {
    gotoPage(hitPage);
    setRingId(lineId ?? null);
    setTab("Page");
  }

  function showOnPage(entry: { id: string }) {
    setRingId(entry.id);
    setTab("Page");
    scroller.current?.scrollTo({ y: 0, animated: false });
  }

  async function openDeck() {
    setTab("Deck");
    try {
      const found = await api.deckCoverage(book);
      setCoverage(found.sections);
    } catch {
      setCoverage([]);
    }
  }

  const sectionNumber = pageData?.section_number ?? null;
  const entry = meta?.toc.find((item) => item.start <= page && item.end >= page);

  return (
    <View style={[styles.page, { backgroundColor: palette.paper }]}>
      <ScrollView ref={scroller} style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <FlatList
            horizontal
            data={books}
            keyExtractor={(item) => item.id}
            style={styles.shelf}
            renderItem={({ item }) => (
              <Pressable
                testID={`book-${item.id}`}
                accessibilityRole="button"
                accessibilityLabel={item.title}
                accessibilityState={{ selected: book === item.id }}
                onPress={() => openBook(item.id)}
                style={[styles.chip, { borderColor: palette.controlBorder, backgroundColor: book === item.id ? palette.accentSoft : palette.surface }]}
              >
                <Text style={[styles.chipText, { color: book === item.id ? palette.accent : palette.inkSecondary }]}>{item.title}</Text>
              </Pressable>
            )}
          />
        </View>
        {meta && (
          <View style={styles.row}>
            <FlatList
              horizontal
              data={meta.toc}
              keyExtractor={(item) => item.id}
              style={styles.shelf}
              renderItem={({ item }) => (
                <Pressable
                  testID={`toc-${item.id}`}
                  accessibilityRole="button"
                  accessibilityLabel={item.title}
                  accessibilityState={{ selected: entry?.id === item.id }}
                  onPress={() => { gotoPage(item.start); track({ verb: "toc_jump", page: item.start, section: item.id }); }}
                  style={[styles.chip, { borderColor: palette.controlBorder, backgroundColor: entry?.id === item.id ? palette.accentSoft : palette.surface }]}
                >
                  <Text style={[styles.chipText, { color: entry?.id === item.id ? palette.accent : palette.inkSecondary }]}>{item.title}</Text>
                </Pressable>
              )}
            />
          </View>
        )}
        <View style={styles.row}>
          <TextInput
            testID="reader-search"
            nativeID="reader-search"
            accessibilityLabel="Find in book"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={() => void search()}
            placeholder="Find"
            placeholderTextColor={palette.inkTertiary}
            style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
          />
          <Pressable
            testID="reader-pager-prev"
            accessibilityRole="button"
            accessibilityLabel="Previous page"
            accessibilityState={{ disabled: page <= 1 }}
            disabled={page <= 1}
            onPress={() => gotoPage(page - 1)}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>Prev</Text>
          </Pressable>
          <Text testID="page-number" accessibilityLabel={`Page ${page}`} style={[styles.count, { color: palette.inkSecondary }]}>{page}</Text>
          <Pressable
            testID="reader-pager-next"
            accessibilityRole="button"
            accessibilityLabel="Next page"
            accessibilityState={{ disabled: meta ? page >= meta.page_count : false }}
            disabled={meta ? page >= meta.page_count : false}
            onPress={() => gotoPage(page + 1)}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>Next</Text>
          </Pressable>
          <Pressable
            testID="reader-zoom"
            accessibilityRole="button"
            accessibilityLabel={zoom === 1 ? "Zoom in" : "Zoom to 100%"}
            onPress={() => setZoom(zoom === 1 ? 1.5 : 1)}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>{zoom === 1 ? "Zoom" : "100%"}</Text>
          </Pressable>
        </View>
        {hits.length > 0 && (
          <FlatList
            data={hits}
            keyExtractor={(item, index) => `${item.page}-${index}`}
            style={styles.hits}
            renderItem={({ item }) => (
              <Pressable
                testID={`search-${item.page}`}
                accessibilityRole="button"
                accessibilityLabel={`Open search result on page ${item.page}`}
                onPress={() => locateHit(item.page)}
                style={styles.hitRow}
              >
                <Text style={[styles.body, { color: palette.ink }]} numberOfLines={2}>{item.snippet}</Text>
                <Text style={[styles.meta, { color: palette.inkSecondary }]}>{`p ${item.page}`}</Text>
              </Pressable>
            )}
          />
        )}
        {error && (
          <Text
            testID="reader-error"
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={[styles.body, { color: palette.refused }]}
          >
            {error}
          </Text>
        )}

        <FlatList
          horizontal
          data={TABS}
          keyExtractor={(item) => item}
          style={styles.tabs}
          renderItem={({ item }) => (
            <Pressable
              testID={`tab-${item.toLowerCase()}`}
              accessibilityRole="button"
              accessibilityLabel={item}
              accessibilityState={{ selected: tab === item }}
              onPress={() => item === "Deck" ? void openDeck() : setTab(item)}
              style={[styles.chip, { borderColor: palette.controlBorder, backgroundColor: tab === item ? palette.accentSoft : palette.surface }]}
            >
              <Text style={[styles.chipText, { color: tab === item ? palette.accent : palette.inkSecondary }]}>{item}</Text>
            </Pressable>
          )}
        />

        {tab === "Page" && (
          <View style={[styles.stageWrap, { width: `${zoom * 100}%` }]}>
            {map?.available ? (
              <PageStage
                page={page}
                book={book}
                map={map}
                ringId={ringId}
                theme={theme}
                onPin={(x, y) => void pin(x, y)}
                onLine={(line) => { setQuote(line.text); setRingId(line.id); }}
              />
            ) : (
              <Text style={[styles.body, { color: palette.inkSecondary }]}>Line map unavailable · re-import the PDF</Text>
            )}
            {pageData?.text && !map?.available && (
              <Text style={[styles.body, { color: palette.ink }]}>{pageData.text.slice(0, 1200)}</Text>
            )}
          </View>
        )}
        {tab === "Transcript" && (
          <TranscriptView
            lines={map?.lines ?? []}
            notes={annotations}
            page={page}
            sectionNumber={sectionNumber}
            theme={theme}
            available={Boolean(map?.available)}
            onShow={showOnPage}
          />
        )}
        {tab === "Study" && <StudyPanel section={entry?.id ?? null} book={book} page={page} />}
        {tab === "Steps" && (
          <>
            <AskComposer quote={quote} theme={theme} onSolved={setSolve} />
            {solve && (
              <>
                <StepPlayer steps={solve.steps} theme={theme} onShowAll={() => setShowAll(!showAll)} />
                {showAll && <StepList steps={solve.steps} theme={theme} />}
              </>
            )}
          </>
        )}
        {tab === "Deck" && <DeckPanel theme={theme} book={book} coverage={coverage} />}
        {tab === "Tutor" && <TutorPanel theme={theme} />}
        {tab === "Progress" && <ProgressPanel theme={theme} />}
        {tab === "Spots" && <AnnotationList items={annotations} theme={theme} onDelete={(id) => void removeSpot(id)} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { flex: 1 },
  content: { padding: space[4], gap: space[2], paddingBottom: space[9] },
  row: { flexDirection: "row", alignItems: "center", gap: space[2] },
  shelf: { flexGrow: 0, maxHeight: 44 },
  tabs: { flexGrow: 0, maxHeight: 48, marginTop: space[2] },
  chip: { borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, justifyContent: "center", marginRight: space[2] },
  chipText: { fontSize: typeSize.chrome },
  input: { flex: 1, minWidth: 140, borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, fontSize: typeSize.body },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[2] },
  buttonText: { fontSize: typeSize.chrome, fontWeight: "600" },
  count: { fontSize: typeSize.chrome, minWidth: 32, textAlign: "center" },
  body: { fontSize: typeSize.body },
  meta: { fontSize: typeSize.micro },
  stageWrap: { alignSelf: "center" },
  hits: { maxHeight: 200 },
  hitRow: { paddingVertical: space[2], borderBottomWidth: 1, gap: space[1] },
});
