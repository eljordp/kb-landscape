export const THEMES = [
  {
    id: "garden",
    label: "garden",
    swatches: ["#ece6d8", "#1a2e23", "#b8896f"],
  },
  {
    id: "coast",
    label: "coast",
    swatches: ["#f3f6f1", "#173a45", "#8aa897"],
  },
  {
    id: "estate",
    label: "estate",
    swatches: ["#efe7d7", "#171917", "#bd8b4a"],
  },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export function isThemeId(value: string | null): value is ThemeId {
  return THEMES.some((theme) => theme.id === value);
}
