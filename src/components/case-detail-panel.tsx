"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import type { CaseStudy } from "@/data/portfolio";
import FlowDiagram from "./flow-diagram";

interface Props {
  caseStudy: CaseStudy;
}

export default function CaseDetailPanel({ caseStudy }: Props) {
  return (
    <PanelBox
      id="case-detail-panel"
      role="tabpanel"
      aria-labelledby={`case-detail-title-${caseStudy.id}`}
    >
      <HeroBox>
        <Typography component="span" variant="display2/bold" aria-hidden="true">
          {caseStudy.index}
        </Typography>
        <Box>
          <Typography component="p" variant="label2/bold">
            {caseStudy.targetSignal}
          </Typography>
          <Typography
            component="h3"
            variant="title2/bold"
            id={`case-detail-title-${caseStudy.id}`}
          >
            {caseStudy.title}
          </Typography>
          <Typography component="p" variant="body2/reading/regular">
            {caseStudy.subtitle}
          </Typography>
        </Box>
      </HeroBox>

      <NoteGridBox>
        <CaseNoteBox>
          <Typography component="strong" variant="label1/normal/bold">
            Problem
          </Typography>
          <Typography component="p" variant="body2/reading/regular">
            {caseStudy.problem}
          </Typography>
        </CaseNoteBox>
        <CaseNoteBox>
          <Typography component="strong" variant="label1/normal/bold">
            왜 중요했는가
          </Typography>
          <Typography component="p" variant="body2/reading/regular">
            {caseStudy.why}
          </Typography>
        </CaseNoteBox>
        <CaseNoteBox isWide>
          <Typography component="strong" variant="label1/normal/bold">
            판단
          </Typography>
          <Typography component="p" variant="body2/reading/regular">
            {caseStudy.judgment}
          </Typography>
        </CaseNoteBox>
      </NoteGridBox>

      <ColumnGridBox>
        <DetailSectionBox>
          <Typography component="h4" variant="heading2/bold">
            구현
          </Typography>
          <NumberListBox>
            {caseStudy.implementation.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </NumberListBox>
        </DetailSectionBox>
        <DetailSectionBox>
          <Typography component="h4" variant="heading2/bold">
            결과 / 검증
          </Typography>
          <BulletListBox>
            {caseStudy.result.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {caseStudy.verification.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </BulletListBox>
        </DetailSectionBox>
      </ColumnGridBox>

      <FooterBox>
        <Typography component="p" variant="body2/reading/regular">
          {caseStudy.publicBoundary}
        </Typography>
        <TagListBox aria-label="케이스 태그">
          {caseStudy.tags.map((tag) => (
            <TagBox key={tag}>{tag}</TagBox>
          ))}
        </TagListBox>
      </FooterBox>

      <FlowDiagram steps={caseStudy.flow} />
    </PanelBox>
  );
}

const PanelBox = styled("article")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(5),
  minWidth: 0,
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  color: theme.vars.palette.text.heavy,
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
  },
}));

const HeroBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "76px minmax(0, 1fr)",
  gap: theme.spacing(5),
  minWidth: 0,
  paddingBottom: theme.spacing(5),
  borderBottom: `1px solid ${theme.vars.palette.line.general}`,
  "& h3": {
    margin: theme.spacing(1, 0, 2),
    letterSpacing: 0,
    wordBreak: "keep-all",
  },
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const NoteGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(3),
  minWidth: 0,
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const CaseNoteBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isWide",
})<{ isWide?: boolean }>(({ theme, isWide }) => ({
  display: "grid",
  alignContent: "start",
  gap: theme.spacing(2),
  minWidth: 0,
  padding: theme.spacing(4),
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.fill.general,
  gridColumn: isWide ? "1 / -1" : undefined,
  "& strong": {
    color: theme.vars.palette.text.heavy,
  },
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
}));

const ColumnGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
  gap: theme.spacing(4),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const DetailSectionBox = styled("section")(({ theme }) => ({
  display: "grid",
  alignContent: "start",
  gap: theme.spacing(3),
  minWidth: 0,
  "& h4": {
    margin: 0,
    color: theme.vars.palette.text.heavy,
  },
}));

const NumberListBox = styled("ol")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  margin: 0,
  padding: 0,
  listStyle: "none",
  "& li": {
    display: "grid",
    gridTemplateColumns: "34px minmax(0, 1fr)",
    gap: theme.spacing(2),
    minWidth: 0,
    color: theme.vars.palette.text.general,
    ...theme.typography["body2/reading/regular"],
  },
  "& span": {
    color: theme.vars.palette.text.assistive,
    ...theme.typography["caption1/bold"],
  },
}));

const BulletListBox = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  margin: 0,
  paddingLeft: theme.spacing(5),
  color: theme.vars.palette.text.general,
  ...theme.typography["body2/reading/regular"],
}));

const FooterBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  minWidth: 0,
  paddingTop: theme.spacing(5),
  borderTop: `1px solid ${theme.vars.palette.line.general}`,
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
}));

const TagListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const TagBox = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 30,
  padding: theme.spacing(0, 2.5),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  color: theme.vars.palette.text.neutral,
  ...theme.typography["caption1/bold"],
}));
