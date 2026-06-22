"use client";

import {
  blue,
  cherryPink,
  common,
  green,
  lightBlue,
  neutral,
  opacity,
  orange,
  red,
} from "@/design-system/colors";
import { alpha, createTheme } from "@mui/material/styles";
import "./types";
import { typographyComponentOptions, typographyOptions } from "./typography";
import "./typography/typographyTypes";

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  typography: typographyOptions,
  breakpoints: {
    values: {
      xs: 0,
      // sm: 768,
      sm: 600,
      md: 1024,
      lg: 1280,
      xl: 1440,
    },
  },
  spacing: 4,
  colorSchemes: {
    // 라이트 모드
    light: {
      palette: {
        static: {
          black: common.black,
          white: common.white,
        },
        primary: {
          main: neutral[900], // deprecated
          general: blue[200], // deprecated
          assistive: blue[300], // deprecated
          action: blue[500],
          mono: neutral[900],
        },
        accent: {
          brand: cherryPink[500],
        },
        text: {
          general: neutral[900],
          heavy: common.black,
          neutral: alpha(neutral[900], opacity[80]),
          alternative: alpha(neutral[750], opacity[55]),
          assistive: alpha(neutral[600], opacity[30]),
          disabled: alpha(neutral[600], opacity[15]),
        },
        background: {
          elevated: {
            general: alpha(common.white, opacity[90]), // deprecated
            alternative: alpha(neutral[100], opacity[90]), // deprecated
          },
          screen: {
            general: common.white,
            alternative: neutral[50],
          },
          fill: {
            general: alpha(neutral[650], opacity[8]),
            heavy: alpha(neutral[800], opacity[15]),
            alternative: alpha(neutral[850], opacity[3]),
          },
        },
        interaction: {
          standby: alpha(neutral[750], opacity[55]),
          disabled: alpha(neutral[600], opacity[10]),
        },
        line: {
          general: alpha(neutral[400], opacity[15]),
          heavy: alpha(neutral[400], opacity[22]),
          alternative: alpha(neutral[300], opacity[10]),
          tile: common.white,
        },
        state: {
          positive: green[400],
          destructive: red[600],
        },
        reverse: {
          primary: common.white, // deprecated
          background: neutral[900], // deprecated
          mono: neutral[900],
          text: neutral[10],
        },
        vivid: {
          general: {
            red: red[400], // deprecated
            orange: orange[450], // deprecated
            green: green[500], // deprecated
            lightblue: lightBlue[350], // deprecated
            blue: blue[400], // deprecated
          },
          assistive: {
            red: alpha(red[400], opacity[10]), // deprecated
            orange: alpha(orange[450], opacity[10]), // deprecated
            green: alpha(green[500], opacity[10]), // deprecated
            lightblue: alpha(lightBlue[350], opacity[10]), // deprecated
            blue: alpha(blue[400], opacity[10]), // deprecated
          },
        },
        material: {
          dimmer: alpha(neutral[950], opacity[55]),
        },
      },
    },
    // 다크 모드
    dark: {
      palette: {
        static: {
          black: common.black,
          white: common.white,
        },
        primary: {
          main: common.white, // deprecated
          general: blue[300], // deprecated
          assistive: blue[200], // deprecated
          action: blue[500],
          mono: common.white,
        },
        accent: {
          brand: cherryPink[400],
        },
        text: {
          general: neutral[50],
          heavy: common.white,
          neutral: alpha(neutral[100], opacity[75]),
          alternative: alpha(neutral[350], opacity[55]),
          assistive: alpha(neutral[400], opacity[30]),
          disabled: alpha(neutral[400], opacity[10]),
        },
        background: {
          elevated: {
            general: alpha(neutral[750], opacity[90]), // deprecated
            alternative: alpha(neutral[800], opacity[90]), // deprecated
          },
          screen: {
            general: neutral[850],
            alternative: neutral[950],
          },
          fill: {
            general: alpha(neutral[300], opacity[10]),
            heavy: alpha(neutral[250], opacity[15]),
            alternative: alpha(neutral[350], opacity[5]),
          },
        },
        interaction: {
          standby: alpha(neutral[350], opacity[55]),
          disabled: alpha(neutral[500], opacity[10]),
        },
        line: {
          general: alpha(neutral[600], opacity[15]),
          heavy: alpha(neutral[400], opacity[22]),
          alternative: alpha(neutral[950], opacity[80]),
          tile: neutral[750],
        },
        state: {
          positive: green[400],
          destructive: red[500],
        },
        reverse: {
          primary: common.black, // deprecated
          background: common.white, // deprecated
          mono: common.white,
          text: neutral[900],
        },
        vivid: {
          general: {
            red: red[400], // deprecated
            orange: orange[450], // deprecated
            green: green[500], // deprecated
            lightblue: lightBlue[300], // deprecated
            blue: blue[400], // deprecated
          },
          assistive: {
            red: alpha(red[400], opacity[30]), // deprecated
            orange: alpha(orange[450], opacity[30]), // deprecated
            green: alpha(green[500], opacity[30]), // deprecated
            lightblue: alpha(lightBlue[300], opacity[30]), // deprecated
            blue: alpha(blue[500], opacity[30]), // deprecated
          },
        },
        material: {
          dimmer: alpha(neutral[950], opacity[55]),
        },
      },
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          backgroundColor: "var(--mui-palette-background-screen-general)",
          color: "var(--mui-palette-text-general)",
        },
        body: {
          backgroundColor: "var(--mui-palette-background-screen-general)",
          color: "var(--mui-palette-text-general)",
        },
        a: {
          color: "var(--mui-palette-text-general)",
        },
        "::selection": {
          backgroundColor: "var(--mui-palette-text-heavy)",
          color: "var(--mui-palette-background-screen-general)",
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: "transparent",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableRipple: true,
        disableFocusRipple: true,
        disableTouchRipple: true,
      },
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: "transparent",
          "&:hover": { backgroundColor: "transparent" },
          "&:active": { backgroundColor: "transparent" },
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
        disableFocusRipple: true,
        disableTouchRipple: true,
      },
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: "transparent",
          "&:hover": { backgroundColor: "transparent" },
          "&:active": { backgroundColor: "transparent" },
        },
      },
    },
    MuiToggleButton: {
      defaultProps: {
        disableRipple: true,
        disableFocusRipple: true,
        disableTouchRipple: true,
      },
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: "transparent",
          "&:hover": { backgroundColor: "transparent" },
          "&:active": { backgroundColor: "transparent" },
        },
      },
    },
    ...typographyComponentOptions,
  },
});

// responsive fontsize
// {@link https://mui.com/material-ui/customization/typography/#responsive-font-sizes}

export default theme;
