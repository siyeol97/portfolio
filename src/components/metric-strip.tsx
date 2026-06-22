"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { metrics } from "@/data/portfolio";
import SectionShell from "./section-shell";

export default function MetricStrip() {
  return (
    <SectionShell
      index="02"
      eyebrow="Operating Snapshot Placeholder"
      title="제품 범위와 프론트엔드 책임을 빠르게 스캔하는 영역 Placeholder입니다."
      description="실제 수치 대신 검토 후 입력할 Placeholder 슬롯으로 구성합니다."
    >
      <MetricGridBox>
        {metrics.map((metric) => (
          <MetricCardBox key={metric.label}>
            <Typography component="p" variant="display2/bold">
              {metric.value}
            </Typography>
            <Typography component="h3" variant="label1/normal/bold">
              {metric.label}
            </Typography>
            <Typography component="p" variant="body2/reading/regular">
              {metric.note}
            </Typography>
          </MetricCardBox>
        ))}
      </MetricGridBox>
    </SectionShell>
  );
}

const MetricGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
  minWidth: 0,
  borderTop: `1px solid ${theme.vars.palette.line.general}`,
  borderLeft: `1px solid ${theme.vars.palette.line.general}`,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const MetricCardBox = styled("article")(({ theme }) => ({
  display: "grid",
  alignContent: "space-between",
  gap: theme.spacing(3),
  minHeight: 176,
  minWidth: 0,
  padding: theme.spacing(5),
  borderRight: `1px solid ${theme.vars.palette.line.general}`,
  borderBottom: `1px solid ${theme.vars.palette.line.general}`,
  backgroundColor: theme.vars.palette.background.screen.general,
  "& p:first-of-type": {
    color: theme.vars.palette.text.heavy,
    letterSpacing: 0,
  },
  "& h3": {
    margin: 0,
    color: theme.vars.palette.text.general,
  },
  "& p:last-of-type": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
}));
