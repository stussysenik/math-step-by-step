import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { colors } from "design-system";
import type { BookLine, BookLines } from "contracts";
import { api } from "@/src/api";
import type { Theme } from "@/src/session";

type Props = {
  page: number;
  book?: string;
  map: BookLines | null;
  ringId: string | null;
  theme: Theme;
  onPin: (x: number, y: number) => void;
  onLine: (line: BookLine) => void;
};

export function PageStage({ page, book, map, ringId, theme, onPin, onLine }: Props) {
  const palette = colors(theme);
  const [size, setSize] = useState({ width: 1, height: 1 });
  const ratio = map && map.width && map.height ? map.width / map.height : 0.75;
  const uri = api.pageImage(page, book);

  return (
    <View
      testID="page-stage"
      onLayout={(event) => setSize(event.nativeEvent.layout)}
      style={styles.stage}
    >
      <Image
        source={{ uri }}
        accessibilityLabel={`Scan of page ${page}`}
        style={[styles.image, { aspectRatio: ratio }]}
        resizeMode="contain"
      />
      <Pressable
        testID="pin-layer"
        accessibilityRole="button"
        accessibilityLabel={`Pin a spot on page ${page}`}
        style={StyleSheet.absoluteFill}
        onPress={(event) => {
          const x = event.nativeEvent.locationX / size.width;
          const y = event.nativeEvent.locationY / size.height;
          if (x >= 0 && x <= 1 && y >= 0 && y <= 1) onPin(x, y);
        }}
      >
        {map?.available && map.lines.map((line) => (
          <Pressable
            key={line.id}
            testID={`line-${line.id}`}
            accessibilityRole="button"
            accessibilityLabel={line.text}
            accessibilityState={{ selected: line.id === ringId }}
            onPress={() => onLine(line)}
            style={[
              styles.line,
              {
                left: `${line.x * 100}%`,
                top: `${line.y * 100}%`,
                width: `${line.w * 100}%`,
                height: `${line.h * 100}%`,
                borderColor: line.id === ringId ? palette.accent : "transparent",
                backgroundColor: line.id === ringId ? palette.accentSoft : "transparent",
              },
            ]}
          />
        ))}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { width: "100%", alignSelf: "center" },
  image: { width: "100%" },
  line: { position: "absolute", borderWidth: 2, borderRadius: 2 },
});
