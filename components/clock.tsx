import { StyleSheet, Text } from "react-native";

import { useNow } from "@/hooks/use-now";
import { usePalette } from "@/hooks/use-palette";

/** Live clock, isolated so only this component re-renders every second. */
export default function Clock() {
  const now = useNow();
  const palette = usePalette();

  return (
    <Text style={[styles.clock, { color: palette.text }]}>
      {now ? now.toLocaleString() : " "}
    </Text>
  );
}

const styles = StyleSheet.create({
  clock: { textAlign: "center", fontVariant: ["tabular-nums"] },
});
