import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { colors, space, typeSize, touch } from "design-system";
import { resetSession, useSession, useTheme } from "@/src/session";
import { ProgressPanel, TutorPanel } from "@/src/components/reader/reader-study";

export function StudyView() {
  const theme = useTheme();
  const palette = colors(theme);
  const session = useSession();
  const [trace, setTrace] = useState("");

  return (
    <ScrollView style={[styles.page, { backgroundColor: palette.paper }]} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <Pressable
          testID="review"
          accessibilityRole="button"
          accessibilityLabel="Start a new session"
          onPress={() => { void resetSession(); setTrace("New session"); }}
          style={[styles.button, { backgroundColor: palette.accent }]}
        >
          <Text style={[styles.buttonText, { color: palette.paper }]}>Review</Text>
        </Pressable>
        <Link href="/reader" asChild>
          <Pressable testID="next-page" accessibilityRole="button" accessibilityLabel="Next page" style={styles.button}>
            <Text style={[styles.buttonText, { color: palette.accent }]}>Next page</Text>
          </Pressable>
        </Link>
        <Text style={[styles.meta, { color: palette.inkTertiary }]}>{session}</Text>
      </View>
      {trace ? <Text accessibilityLiveRegion="polite" style={[styles.meta, { color: palette.inkSecondary }]}>{trace}</Text> : null}
      <Text accessibilityRole="header" style={[styles.heading, { color: palette.ink }]}>Progress</Text>
      <ProgressPanel theme={theme} />
      <Text accessibilityRole="header" style={[styles.heading, { color: palette.ink }]}>Tutor</Text>
      <TutorPanel theme={theme} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: space[4], gap: space[2] },
  row: { flexDirection: "row", alignItems: "center", gap: space[2] },
  heading: { fontSize: typeSize.lead, marginTop: space[4] },
  meta: { fontSize: typeSize.micro },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[4], borderRadius: 4 },
  buttonText: { fontSize: typeSize.chrome, fontWeight: "600" },
});
