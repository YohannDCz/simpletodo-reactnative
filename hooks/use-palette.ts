import { Colors, Palette } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

/** Returns the palette for the active color scheme. */
export function usePalette(): Palette {
  return Colors[useColorScheme() === "dark" ? "dark" : "light"];
}
