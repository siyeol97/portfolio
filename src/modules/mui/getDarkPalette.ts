import type { Theme } from "@mui/material/styles";

type ThemeWithColorSchemes = Theme & {
  colorSchemes?: {
    dark?: {
      palette?: Theme["palette"];
    };
  };
};

export const getDarkPalette = (theme: Theme): Theme["palette"] => {
  const nextTheme = theme as ThemeWithColorSchemes;

  return nextTheme.colorSchemes?.dark?.palette ?? theme.palette;
};
