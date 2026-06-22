import "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";

interface TypeStatic {
  black: string;
  white: string;
}

interface TypeAccent {
  brand: string;
}

interface TypePrimaryCustomProps {
  general: string;
  assistive: string;
  action: string;
  mono: string;
}

interface TypeInteraction {
  standby: string;
  disabled: string;
}

interface TypeLine {
  general: string;
  heavy: string;
  alternative: string;
  tile: string;
}

interface TypeState {
  positive: string;
  destructive: string;
}

interface TypeReverse {
  primary: string;
  background: string;
  text: string;
  mono: string;
}

interface TypeVivid {
  general: {
    red: string;
    orange: string;
    green: string;
    lightblue: string;
    blue: string;
  };
  assistive: {
    red: string;
    orange: string;
    green: string;
    lightblue: string;
    blue: string;
  };
}

interface TypeMaterial {
  dimmer: string;
}

declare module "@mui/material/styles" {
  interface PaletteColor extends TypePrimaryCustomProps {}

  interface SimplePaletteColorOptions extends Partial<TypePrimaryCustomProps> {}

  interface Palette {
    static: TypeStatic;
    accent: TypeAccent;
    interaction: TypeInteraction;
    line: TypeLine;
    state: TypeState;
    reverse: TypeReverse;
    vivid: TypeVivid;
    material: TypeMaterial;
  }

  interface PaletteOptions {
    static?: TypeStatic;
    accent?: TypeAccent;
    interaction?: TypeInteraction;
    line?: TypeLine;
    state?: TypeState;
    reverse?: TypeReverse;
    vivid?: TypeVivid;
    material?: TypeMaterial;
  }

  interface TypeText {
    general: TypeText["primary"];
    heavy: TypeText["primary"];
    neutral: TypeText["primary"];
    alternative: TypeText["primary"];
    assistive: TypeText["primary"];
    disabled: TypeText["primary"];
  }

  interface TypeBackground {
    elevated: {
      general: string;
      alternative: string;
    };
    screen: {
      general: string;
      alternative: string;
    };
    fill: {
      general: string;
      heavy: string;
      alternative: string;
    };
  }
}
