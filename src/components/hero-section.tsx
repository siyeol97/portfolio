"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { FileText, Github, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { profile, sitiProject } from "@/data/portfolio";

const profileLinkIcons = {
  github: Github,
  resume: FileText,
  contact: Mail,
};

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : { opacity: 0, y: 18 };
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.46, ease: "easeOut" as const };

  return (
    <HeroBox id="top">
      <IdentityBox
        initial={initial}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        <Typography component="p" variant="label2/bold">
          Product System Console Placeholder
        </Typography>
        <NameText>{profile.name}</NameText>
        <Typography component="h2" variant="title2/medium">
          {profile.headline}
        </Typography>
        <Typography component="p" variant="body1/reading/regular">
          {profile.summary}
        </Typography>
        <MethodListBox aria-label="문제 해결 방식">
          {profile.method.map((item) => (
            <MethodChipBox key={item}>{item}</MethodChipBox>
          ))}
        </MethodListBox>
        <ActionListBox aria-label="프로필 링크">
          {profile.links.map((link) => {
            const Icon = profileLinkIcons[link.kind];

            return (
              <ActionLink
                href={link.href}
                target={link.kind === "contact" ? undefined : "_blank"}
                rel={link.kind === "contact" ? undefined : "noreferrer"}
                key={link.label}
              >
                <Icon size={17} strokeWidth={2.3} />
                {link.label}
              </ActionLink>
            );
          })}
        </ActionListBox>
      </IdentityBox>

      <ConsoleBox
        initial={initial}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.46, delay: 0.08, ease: "easeOut" }
        }
      >
        <ConsoleHeaderBox>
          <ProductMarkBox>
            <Image src="/logo/siti-app-logo.svg" alt="SITI" width={48} height={48} />
            <Box>
              <Typography component="p" variant="label1/normal/bold">
                {sitiProject.title}
              </Typography>
              <Typography component="p" variant="caption1/medium">
                {sitiProject.subtitle}
              </Typography>
            </Box>
          </ProductMarkBox>
          <Typography component="span" variant="caption1/bold">
            00
          </Typography>
        </ConsoleHeaderBox>
        <ConsoleGridBox>
          <ConsoleCellBox>
            <Typography component="p" variant="caption1/bold">
              Built from 0
            </Typography>
            <Typography component="strong" variant="heading2/bold">
              역할 범위 Placeholder
            </Typography>
          </ConsoleCellBox>
          <ConsoleCellBox>
            <Typography component="p" variant="caption1/bold">
              Surface
            </Typography>
            <Typography component="strong" variant="heading2/bold">
              3개 표면 Placeholder
            </Typography>
          </ConsoleCellBox>
          <ConsoleCellBox>
            <Typography component="p" variant="caption1/bold">
              Team
            </Typography>
            <Typography component="strong" variant="heading2/bold">
              제품팀 맥락 Placeholder
            </Typography>
          </ConsoleCellBox>
          <ConsoleCellBox>
            <Typography component="p" variant="caption1/bold">
              Verify
            </Typography>
            <Typography component="strong" variant="heading2/bold">
              검증 루프 Placeholder
            </Typography>
          </ConsoleCellBox>
        </ConsoleGridBox>
      </ConsoleBox>
    </HeroBox>
  );
}

const HeroBox = styled("section")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.2fr) minmax(320px, 0.72fr)",
  alignItems: "center",
  gap: theme.spacing(12),
  width: "min(100% - 32px, 1180px)",
  minHeight: "min(760px, calc(100svh - 72px))",
  margin: "0 auto",
  padding: theme.spacing(18, 0, 14),
  borderBottom: `1px solid ${theme.vars.palette.line.heavy}`,
  scrollMarginTop: theme.spacing(24),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(8),
    minHeight: "auto",
    padding: theme.spacing(16, 0, 12),
  },
  [theme.breakpoints.down("sm")]: {
    width: "min(100% - 24px, 1180px)",
    paddingTop: theme.spacing(12),
  },
}));

const IdentityBox = styled(motion.div)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(5),
  minWidth: 0,
  borderTop: `2px solid ${theme.vars.palette.line.heavy}`,
  paddingTop: theme.spacing(6),
  color: theme.vars.palette.text.heavy,
  "& > p:first-of-type": {
    color: theme.vars.palette.text.neutral,
  },
  "& h2": {
    maxWidth: 780,
    color: theme.vars.palette.text.general,
    letterSpacing: 0,
    wordBreak: "normal",
    overflowWrap: "anywhere",
  },
  "& > p:last-of-type": {
    maxWidth: 700,
    color: theme.vars.palette.text.neutral,
    overflowWrap: "anywhere",
  },
  [theme.breakpoints.down("sm")]: {
    "& h2": {
      fontSize: 24,
      lineHeight: "34px",
    },
  },
}));

const NameText = styled("h1")(({ theme }) => ({
  margin: 0,
  color: theme.vars.palette.text.heavy,
  fontSize: 78,
  lineHeight: 0.92,
  fontWeight: 900,
  letterSpacing: 0,
  wordBreak: "keep-all",
  overflowWrap: "anywhere",
  [theme.breakpoints.down("md")]: {
    fontSize: 64,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 44,
  },
}));

const MethodListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const MethodChipBox = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 34,
  padding: theme.spacing(0, 3),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  color: theme.vars.palette.text.general,
  ...theme.typography["label2/bold"],
}));

const ActionListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const ActionLink = styled("a")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),
  minHeight: 42,
  padding: theme.spacing(0, 3.5),
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  color: theme.vars.palette.text.heavy,
  ...theme.typography["label2/bold"],
  transition: "background-color 160ms ease, border-color 160ms ease",
  "&:hover, &:focus-visible": {
    borderColor: theme.vars.palette.primary.action,
    backgroundColor: theme.vars.palette.background.fill.general,
    outline: "none",
  },
}));

const ConsoleBox = styled(motion.aside)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(5),
  minWidth: 0,
  alignSelf: "stretch",
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  padding: theme.spacing(5),
}));

const ConsoleHeaderBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(4),
  borderBottom: `1px solid ${theme.vars.palette.line.general}`,
  paddingBottom: theme.spacing(5),
  color: theme.vars.palette.text.heavy,
}));

const ProductMarkBox = styled(Box)(({ theme }) => ({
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

const ConsoleGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  borderTop: `1px solid ${theme.vars.palette.line.general}`,
  borderLeft: `1px solid ${theme.vars.palette.line.general}`,
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const ConsoleCellBox = styled(Box)(({ theme }) => ({
  display: "grid",
  alignContent: "space-between",
  gap: theme.spacing(4),
  minHeight: 132,
  minWidth: 0,
  padding: theme.spacing(4),
  borderRight: `1px solid ${theme.vars.palette.line.general}`,
  borderBottom: `1px solid ${theme.vars.palette.line.general}`,
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.alternative,
  },
  "& strong": {
    color: theme.vars.palette.text.heavy,
    wordBreak: "keep-all",
  },
}));
