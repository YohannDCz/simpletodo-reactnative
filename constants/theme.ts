/**
 * App palette for light and dark mode.
 * https://docs.expo.dev/guides/color-schemes/
 */
export const Colors = {
  light: {
    text: "#11181C",
    mutedText: "#687076",
    background: "#F2F4F5",
    card: "#FFFFFF",
    border: "#C9CED2",
    primary: "#1D4ED8",
    danger: "#DC2626",
    success: "#15803D",
    accent: "#7E22CE",
  },
  dark: {
    text: "#ECEDEE",
    mutedText: "#9BA1A6",
    background: "#151718",
    card: "#1F2224",
    border: "#3A3F42",
    primary: "#3B82F6",
    danger: "#EF4444",
    success: "#4ADE80",
    accent: "#C084FC",
  },
};

export type Palette = (typeof Colors)["light"];
