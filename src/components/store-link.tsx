"use client";

import { styled } from "@mui/material/styles";
import Image from "next/image";
import type { StoreLink as StoreLinkData } from "@/data/portfolio";

interface Props {
  link: StoreLinkData;
  tone?: "light" | "dark";
}

const storeIconSrc: Record<StoreLinkData["icon"], string> = {
  apple: "/store/apple.svg",
  "google-play": "/store/google-play.svg",
};

export default function StoreLink({ link, tone = "light" }: Props) {
  return (
    <StoreAnchor
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      title={link.label}
      isDark={tone === "dark"}
    >
      <Image src={storeIconSrc[link.icon]} width={22} height={22} alt="" />
    </StoreAnchor>
  );
}

const StoreAnchor = styled("a", {
  shouldForwardProp: (prop) => prop !== "isDark",
})<{ isDark: boolean }>(({ theme, isDark }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 42,
  height: 42,
  minWidth: 42,
  border: `1px solid ${
    isDark ? theme.vars.palette.line.tile : theme.vars.palette.line.heavy
  }`,
  borderRadius: 8,
  backgroundColor: isDark
    ? theme.vars.palette.background.fill.general
    : theme.vars.palette.background.screen.general,
  color: isDark ? theme.vars.palette.text.heavy : theme.vars.palette.text.heavy,
  transition:
    "background-color 160ms ease, border-color 160ms ease, color 160ms ease",
  "&:hover, &:focus-visible": {
    borderColor: theme.vars.palette.primary.action,
    backgroundColor: isDark
      ? theme.vars.palette.background.fill.heavy
      : theme.vars.palette.background.fill.general,
    outline: "none",
  },
}));
