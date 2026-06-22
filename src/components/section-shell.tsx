"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import type { ReactNode } from "react";
import RevealBox from "./reveal-box";

interface Props {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  isDark?: boolean;
}

export default function SectionShell({
  id,
  index,
  eyebrow,
  title,
  description,
  actions,
  children,
  isDark = false,
}: Props) {
  return (
    <Container id={id}>
      <RevealBox>
        <HeaderBox>
          <IndexText aria-hidden="true" isDark={isDark}>
            {index}
          </IndexText>
          <HeadingBox>
            <TitleClusterBox>
              <Typography
                component="p"
                variant="label2/bold"
                color={isDark ? "text.alternative" : "text.neutral"}
              >
                {eyebrow}
              </Typography>
              <TitleRowBox>
                <Typography component="h2" variant="display2/bold" color="text.heavy">
                  {title}
                </Typography>
                {actions ? <ActionsBox>{actions}</ActionsBox> : null}
              </TitleRowBox>
            </TitleClusterBox>
            {description ? (
              <DescriptionText isDark={isDark}>{description}</DescriptionText>
            ) : null}
          </HeadingBox>
        </HeaderBox>
      </RevealBox>
      <RevealBox delay={0.06}>{children}</RevealBox>
    </Container>
  );
}

const Container = styled("section")(({ theme }) => ({
  width: "min(100% - 32px, 1180px)",
  margin: "0 auto",
  scrollMarginTop: theme.spacing(26),
  padding: theme.spacing(28, 0),
  color: theme.vars.palette.text.general,
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(20, 0),
  },
  [theme.breakpoints.down("sm")]: {
    width: "min(100% - 24px, 1180px)",
    padding: theme.spacing(16, 0),
  },
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "88px minmax(0, 1fr)",
  gap: theme.spacing(8),
  minWidth: 0,
  borderTop: `1px solid ${theme.vars.palette.line.heavy}`,
  paddingTop: theme.spacing(5),
  marginBottom: theme.spacing(10),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(4),
  },
}));

const IndexText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isDark",
})<{ isDark: boolean }>(({ theme, isDark }) => ({
  color: isDark ? theme.vars.palette.text.alternative : theme.vars.palette.text.assistive,
  ...theme.typography["heading1/bold"],
}));

const HeadingBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.1fr) minmax(260px, 0.54fr)",
  gap: theme.spacing(10),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(4),
  },
}));

const TitleClusterBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(4),
  minWidth: 0,
  "& h2": {
    letterSpacing: 0,
    wordBreak: "keep-all",
  },
}));

const TitleRowBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  flexWrap: "wrap",
  gap: theme.spacing(4),
  minWidth: 0,
}));

const ActionsBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
  paddingTop: theme.spacing(1),
}));

const DescriptionText = styled("p", {
  shouldForwardProp: (prop) => prop !== "isDark",
})<{ isDark: boolean }>(({ theme, isDark }) => ({
  margin: 0,
  color: isDark ? theme.vars.palette.text.alternative : theme.vars.palette.text.neutral,
  maxWidth: 420,
  ...theme.typography["body1/reading/regular"],
  wordBreak: "keep-all",
}));
