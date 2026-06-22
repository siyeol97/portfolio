"use client";

import { Box, ButtonBase, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import type { FlowStep } from "@/data/portfolio";

interface Props {
  steps: FlowStep[];
}

export default function FlowDiagram({ steps }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <ContainerBox aria-label="문제 해결 흐름">
      <HeaderBox>
        <Typography component="h4" variant="heading2/bold">
          Flow Placeholder
        </Typography>
        <Typography component="p" variant="body2/reading/regular">
          {activeStep.detail}
        </Typography>
      </HeaderBox>
      <StepGridBox>
        {steps.map((step, index) => (
          <StepButton
            type="button"
            key={`${step.label}-${index}`}
            selected={index === activeIndex}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            <Typography component="span" variant="caption1/bold">
              {String(index + 1).padStart(2, "0")}
            </Typography>
            <Box>
              <Typography component="strong" variant="label1/normal/bold">
                {step.label}
              </Typography>
              <Typography component="p" variant="caption1/regular">
                {step.detail}
              </Typography>
            </Box>
          </StepButton>
        ))}
      </StepGridBox>
    </ContainerBox>
  );
}

const ContainerBox = styled("aside")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(4),
  minWidth: 0,
  padding: theme.spacing(4),
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.fill.alternative,
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  minWidth: 0,
  "& h4, & p": {
    margin: 0,
  },
  "& h4": {
    color: theme.vars.palette.text.heavy,
  },
  "& p": {
    color: theme.vars.palette.text.neutral,
  },
}));

const StepGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: theme.spacing(2),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const StepButton = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>(({ theme, selected }) => ({
  display: "grid",
  gridTemplateColumns: "28px minmax(0, 1fr)",
  gap: theme.spacing(2),
  alignItems: "start",
  width: "100%",
  minWidth: 0,
  minHeight: 104,
  padding: theme.spacing(3),
  border: `1px solid ${
    selected ? theme.vars.palette.primary.action : theme.vars.palette.line.general
  }`,
  borderRadius: 8,
  backgroundColor: selected
    ? theme.vars.palette.background.fill.general
    : theme.vars.palette.background.screen.general,
  color: theme.vars.palette.text.heavy,
  textAlign: "left",
  transition: "background-color 160ms ease, border-color 160ms ease",
  "&:hover, &:focus-visible": {
    borderColor: theme.vars.palette.primary.action,
    outline: "none",
  },
  "& strong, & p": {
    margin: 0,
    wordBreak: "keep-all",
  },
  "& span": {
    color: theme.vars.palette.text.assistive,
  },
  "& strong": {
    color: theme.vars.palette.text.heavy,
  },
  "& p": {
    color: theme.vars.palette.text.neutral,
  },
}));
