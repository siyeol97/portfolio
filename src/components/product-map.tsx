"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import { productSurfaces, sitiProject } from "@/data/portfolio";
import SectionShell from "./section-shell";
import StoreLink from "./store-link";

export default function ProductMap() {
  return (
    <SectionShell
      id="siti"
      index="03"
      eyebrow="Product System Placeholder"
      title="SITI를 세 개의 프론트엔드 표면으로 나누어 설명하는 제목 Placeholder입니다."
      description={sitiProject.description}
      actions={
        <StoreLinkGroupBox aria-label="SITI 스토어 링크">
          {sitiProject.storeLinks.map((link) => (
            <StoreLink key={link.label} link={link} />
          ))}
        </StoreLinkGroupBox>
      }
    >
      <ProductIntroBox>
        <ProductLogoBox>
          <Image src="/logo/siti-app-logo.svg" alt="SITI" width={64} height={64} />
          <Box>
            <Typography component="p" variant="heading1/bold">
              {sitiProject.title}
            </Typography>
            <Typography component="p" variant="body2/reading/regular">
              {sitiProject.subtitle}
            </Typography>
          </Box>
        </ProductLogoBox>
        <TagListBox aria-label="SITI 프로젝트 태그">
          {sitiProject.tags.map((tag) => (
            <TagBox key={tag}>{tag}</TagBox>
          ))}
        </TagListBox>
      </ProductIntroBox>

      <SurfaceGridBox>
        {productSurfaces.map((surface) => (
          <SurfacePanelBox key={surface.id}>
            <SurfaceHeaderBox>
              <Typography component="span" variant="heading2/bold">
                {surface.index}
              </Typography>
              <Typography component="p" variant="label1/normal/bold">
                {surface.name}
              </Typography>
            </SurfaceHeaderBox>
            <Typography component="h3" variant="title3/bold">
              {surface.role}
            </Typography>
            <Typography component="p" variant="body2/normal/bold">
              {surface.stack}
            </Typography>
            <Typography component="p" variant="body2/reading/regular">
              {surface.description}
            </Typography>
            <ResponsibilityListBox>
              {surface.responsibilities.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ResponsibilityListBox>
            <SignalBox>{surface.targetSignal}</SignalBox>
          </SurfacePanelBox>
        ))}
      </SurfaceGridBox>
    </SectionShell>
  );
}

const StoreLinkGroupBox = styled("nav")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const ProductIntroBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(4),
  minWidth: 0,
  marginBottom: theme.spacing(6),
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  [theme.breakpoints.down("sm")]: {
    alignItems: "flex-start",
    flexDirection: "column",
  },
}));

const ProductLogoBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(3),
  minWidth: 0,
  "& p": {
    margin: 0,
  },
  "& p:last-child": {
    color: theme.vars.palette.text.neutral,
  },
}));

const TagListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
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

const SurfaceGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: theme.spacing(4),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const SurfacePanelBox = styled("article")(({ theme }) => ({
  display: "grid",
  gridTemplateRows: "auto auto auto auto 1fr auto",
  gap: theme.spacing(4),
  minWidth: 0,
  minHeight: 560,
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  "& h3": {
    margin: 0,
    color: theme.vars.palette.text.heavy,
    letterSpacing: 0,
    wordBreak: "keep-all",
  },
  "& > p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
  "& > p:nth-of-type(2)": {
    color: theme.vars.palette.text.alternative,
  },
  [theme.breakpoints.down("md")]: {
    minHeight: 0,
  },
}));

const SurfaceHeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(3),
  color: theme.vars.palette.text.heavy,
  "& p": {
    margin: 0,
  },
}));

const ResponsibilityListBox = styled("ol")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  margin: 0,
  padding: 0,
  listStyle: "none",
  color: theme.vars.palette.text.general,
  "& li": {
    display: "grid",
    gridTemplateColumns: "34px minmax(0, 1fr)",
    gap: theme.spacing(2),
    minWidth: 0,
    ...theme.typography["body2/reading/regular"],
  },
  "& span": {
    color: theme.vars.palette.text.assistive,
    ...theme.typography["caption1/bold"],
  },
}));

const SignalBox = styled(Box)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(3),
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.fill.general,
  color: theme.vars.palette.text.general,
  ...theme.typography["label1/reading/bold"],
  wordBreak: "keep-all",
}));
