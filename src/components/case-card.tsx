"use client";

import { Box, ButtonBase, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import type { CaseStudy } from "@/data/portfolio";

interface Props {
  caseStudy: CaseStudy;
  active: boolean;
  onSelect: () => void;
}

export default function CaseCard({ caseStudy, active, onSelect }: Props) {
  return (
    <CardButton
      type="button"
      role="tab"
      selected={active}
      aria-selected={active}
      aria-controls="case-detail-panel"
      onClick={onSelect}
    >
      <Typography component="span" variant="label2/bold" aria-hidden="true">
        {caseStudy.index}
      </Typography>
      <CopyBox>
        <Typography component="strong" variant="label1/normal/bold">
          {caseStudy.title}
        </Typography>
        <Typography component="em" variant="caption1/medium">
          {caseStudy.targetSignal}
        </Typography>
      </CopyBox>
    </CardButton>
  );
}

const CardButton = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>(({ theme, selected }) => ({
  display: "grid",
  gridTemplateColumns: "36px minmax(0, 1fr)",
  gap: theme.spacing(3),
  width: "100%",
  minWidth: 0,
  minHeight: 92,
  padding: theme.spacing(4),
  border: `1px solid ${
    selected ? theme.vars.palette.text.heavy : theme.vars.palette.line.general
  }`,
  borderRadius: 8,
  backgroundColor: selected
    ? theme.vars.palette.background.fill.general
    : theme.vars.palette.background.screen.general,
  color: theme.vars.palette.text.heavy,
  textAlign: "left",
  transition: "background-color 160ms ease, border-color 160ms ease",
  "& > span": {
    color: selected ? theme.vars.palette.text.heavy : theme.vars.palette.text.assistive,
  },
  "&:hover, &:focus-visible": {
    borderColor: theme.vars.palette.primary.action,
    outline: "none",
  },
  [theme.breakpoints.down("md")]: {
    minWidth: 280,
    scrollSnapAlign: "start",
  },
}));

const CopyBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1),
  minWidth: 0,
  "& strong": {
    color: theme.vars.palette.text.heavy,
    wordBreak: "keep-all",
  },
  "& em": {
    color: theme.vars.palette.text.neutral,
    fontStyle: "normal",
    wordBreak: "keep-all",
  },
}));
