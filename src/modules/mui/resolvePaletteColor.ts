import type { Theme } from "@mui/material/styles";

export const resolvePaletteColor = (
  palette: Theme["palette"],
  color: string | undefined
) => {
  if (!color || !color.includes(".")) {
    return color;
  }

  const colorPath = color.split(".");
  let resolvedColor: unknown = palette;

  for (const key of colorPath) {
    if (
      resolvedColor &&
      typeof resolvedColor === "object" &&
      key in resolvedColor
    ) {
      resolvedColor = (resolvedColor as Record<string, unknown>)[key];
      continue;
    }

    return color;
  }

  return typeof resolvedColor === "string" ? resolvedColor : color;
};
