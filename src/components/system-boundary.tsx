"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { boundaryItems } from "@/data/portfolio";
import SectionShell from "./section-shell";

export default function SystemBoundary() {
  return (
    <SectionShell
      id="boundary"
      index="05"
      eyebrow="System Boundary Placeholder"
      title="제품 표면 사이의 책임 경계를 설명하는 영역 Placeholder입니다."
      description="무엇을 어디서 책임지고, 어떤 정보는 공개하지 않는지 보여주는 문구 Placeholder입니다."
    >
      <BoundaryGridBox>
        {boundaryItems.map((item) => (
          <BoundaryCardBox key={item.id}>
            <CardHeaderBox>
              <Typography component="span" variant="heading2/bold">
                {item.index}
              </Typography>
              <Typography component="h3" variant="title3/bold">
                {item.title}
              </Typography>
            </CardHeaderBox>
            <Typography component="p" variant="body2/reading/regular">
              {item.responsibility}
            </Typography>
            <OwnsListBox>
              {item.owns.map((own) => (
                <li key={own}>{own}</li>
              ))}
            </OwnsListBox>
            <BoundaryNoteBox>{item.doesNotOwn}</BoundaryNoteBox>
          </BoundaryCardBox>
        ))}
      </BoundaryGridBox>
    </SectionShell>
  );
}

const BoundaryGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: theme.spacing(4),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const BoundaryCardBox = styled("article")(({ theme }) => ({
  display: "grid",
  alignContent: "start",
  gap: theme.spacing(4),
  minWidth: 0,
  minHeight: 420,
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  "& > p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
  [theme.breakpoints.down("md")]: {
    minHeight: 0,
  },
}));

const CardHeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(3),
  color: theme.vars.palette.text.heavy,
  "& h3": {
    margin: 0,
    letterSpacing: 0,
  },
}));

const OwnsListBox = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  margin: 0,
  paddingLeft: theme.spacing(5),
  color: theme.vars.palette.text.general,
  ...theme.typography["body2/reading/regular"],
}));

const BoundaryNoteBox = styled(Box)(({ theme }) => ({
  minWidth: 0,
  marginTop: "auto",
  padding: theme.spacing(3),
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.fill.general,
  color: theme.vars.palette.text.neutral,
  ...theme.typography["label1/reading/bold"],
  wordBreak: "keep-all",
}));
