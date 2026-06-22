"use client";

import { Box, ButtonBase, Typography, useColorScheme } from "@mui/material";
import { styled, type Theme } from "@mui/material/styles";
import { Github, Moon, Sun } from "lucide-react";
import { links, profile } from "@/data/portfolio";

const navItems = [
  { href: "#siti", label: "제품" },
  { href: "#cases", label: "케이스" },
  { href: "#boundary", label: "경계" },
  { href: "#music-digging", label: "52!" },
  { href: "#engineering", label: "원칙" },
  { href: "#archive", label: "Archive" },
];

export default function SiteHeader() {
  const { mode, setMode, systemMode } = useColorScheme();
  const resolvedMode = mode === "system" ? systemMode : mode;
  const isDarkMode = resolvedMode === "dark";
  const nextMode = isDarkMode ? "light" : "dark";
  const themeToggleLabel = isDarkMode ? "라이트 모드로 전환" : "다크 모드로 전환";
  const ThemeToggleIcon = isDarkMode ? Sun : Moon;

  const handleThemeToggle = () => {
    setMode(nextMode);
  };

  return (
    <HeaderBox>
      <InnerBox>
        {/* Header brand */}
        <BrandLink href="#top" aria-label="맨 위로 이동">
          <Typography
            component="span"
            variant="label1/normal/bold"
            color="text.heavy"
          >
            {profile.name}
          </Typography>
          <Typography
            component="span"
            variant="caption1/medium"
            color="text.neutral"
          >
            {profile.role}
          </Typography>
        </BrandLink>

        {/* Header navigation */}
        <NavBox aria-label="페이지 섹션">
          {navItems.map((item) => (
            <NavLink href={item.href} key={item.href}>
              {item.label}
            </NavLink>
          ))}
        </NavBox>

        {/* Header actions */}
        <ActionGroupBox>
          <ThemeToggleButton
            type="button"
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            onClick={handleThemeToggle}
          >
            <ThemeToggleIcon size={18} strokeWidth={2.3} />
          </ThemeToggleButton>
          <ActionLink
            href={links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 열기"
            title="GitHub 열기"
          >
            <Github size={18} strokeWidth={2.3} />
          </ActionLink>
        </ActionGroupBox>
      </InnerBox>
    </HeaderBox>
  );
}

const HeaderBox = styled("header")(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: 30,
  borderBottom: `1px solid ${theme.vars.palette.line.general}`,
  backgroundColor: theme.vars.palette.background.screen.general,
  backdropFilter: "blur(14px)",
}));

const InnerBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(160px, 0.42fr) minmax(0, 1fr) auto",
  alignItems: "center",
  gap: theme.spacing(4),
  width: "min(100% - 32px, 1180px)",
  minHeight: 72,
  margin: "0 auto",
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) 44px",
  },
  [theme.breakpoints.down("sm")]: {
    width: "min(100% - 24px, 1180px)",
    minHeight: 64,
  },
}));

const ActionGroupBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: theme.spacing(2),
  minWidth: 0,
}));

const BrandLink = styled("a")(({ theme }) => ({
  display: "inline-flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),
  minWidth: 0,
  color: theme.vars.palette.text.heavy,
  "& span": {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  "& span:first-of-type": {
    color: theme.vars.palette.text.heavy,
  },
  "& span:last-of-type": {
    color: theme.vars.palette.text.neutral,
  },
}));

const actionButtonStyle = ({ theme }: { theme: Theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 42,
  height: 42,
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  color: theme.vars.palette.text.heavy,
  transition: "background-color 160ms ease, border-color 160ms ease",
  "&:hover, &:focus-visible": {
    borderColor: theme.vars.palette.primary.action,
    backgroundColor: theme.vars.palette.background.fill.general,
    outline: "none",
  },
});

const NavBox = styled("nav")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 0,
  overflowX: "auto",
  borderLeft: `1px solid ${theme.vars.palette.line.general}`,
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": {
    display: "none",
  },
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const NavLink = styled("a")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 36,
  padding: theme.spacing(0, 3.5),
  borderRight: `1px solid ${theme.vars.palette.line.general}`,
  color: theme.vars.palette.text.neutral,
  whiteSpace: "nowrap",
  ...theme.typography["label2/bold"],
  transition: "background-color 160ms ease, color 160ms ease",
  "&:hover, &:focus-visible": {
    backgroundColor: theme.vars.palette.background.fill.general,
    color: theme.vars.palette.text.heavy,
    outline: "none",
  },
}));

const ThemeToggleButton = styled(ButtonBase)(actionButtonStyle);

const ActionLink = styled("a")(actionButtonStyle);
