"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { FileText, Github, Mail } from "lucide-react";
import { links, profile } from "@/data/portfolio";

const archiveLinks = [
  { label: "GitHub 열기", href: links.github, icon: Github, external: true },
  { label: "Resume 열기", href: links.resume, icon: FileText, external: true },
  { label: "Contact 열기", href: links.contact, icon: Mail, external: false },
];

export default function SiteFooter() {
  return (
    <FooterBox id="archive">
      <InnerBox>
        <CopyBox>
          <Typography component="p" variant="label2/bold">
            Archive / Contact Placeholder
          </Typography>
          <Typography component="strong" variant="heading2/bold">
            {profile.name} · {profile.role}
          </Typography>
          <Typography component="p" variant="body2/reading/regular">
            확인 가능한 자료와 연락 수단을 제공하는 마무리 문구 Placeholder입니다.
          </Typography>
        </CopyBox>
        <LinksBox aria-label="Archive 링크">
          {archiveLinks.map((link) => {
            const Icon = link.icon;

            return (
              <IconLink
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                aria-label={link.label}
                key={link.label}
              >
                <Icon size={18} strokeWidth={2.3} />
              </IconLink>
            );
          })}
        </LinksBox>
      </InnerBox>
    </FooterBox>
  );
}

const FooterBox = styled("footer")(({ theme }) => ({
  borderTop: `1px solid ${theme.vars.palette.line.heavy}`,
  backgroundColor: theme.vars.palette.background.screen.general,
}));

const InnerBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(6),
  width: "min(100% - 32px, 1180px)",
  margin: "0 auto",
  padding: theme.spacing(9, 0),
  [theme.breakpoints.down("sm")]: {
    width: "min(100% - 24px, 1180px)",
    alignItems: "flex-start",
    flexDirection: "column",
  },
}));

const CopyBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  minWidth: 0,
  color: theme.vars.palette.text.heavy,
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
  },
  "& strong": {
    color: theme.vars.palette.text.heavy,
  },
}));

const LinksBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const IconLink = styled("a")(({ theme }) => ({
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
}));
