"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import { musicDiggingProject } from "@/data/portfolio";
import SectionShell from "./section-shell";
import StoreLink from "./store-link";

const supportItems = [
  {
    index: "01",
    title: "외부 서비스 연동 Placeholder",
    description: "로그인, 권한, 검색, 재생 같은 외부 연동 내용을 입력할 Placeholder입니다.",
  },
  {
    index: "02",
    title: "모바일 인터랙션 Placeholder",
    description: "피드, 업로드, 프로필 등 모바일 화면 흐름을 설명할 Placeholder입니다.",
  },
  {
    index: "03",
    title: "Native/BFF 경계 Placeholder",
    description: "네이티브 모듈, BFF, 타입 공유 경계를 다룬 내용을 입력할 Placeholder입니다.",
  },
];

export default function SupportingProject() {
  return (
    <DarkBandBox>
      <SectionShell
        id="music-digging"
        index="06"
        eyebrow="52! Supporting Project Placeholder"
        title="SITI 외부의 모바일 제품 구축 경험을 보강하는 영역 Placeholder입니다."
        description={musicDiggingProject.description}
        actions={
          <StoreLinkGroupBox aria-label="52! 스토어 링크">
            {musicDiggingProject.storeLinks.map((link) => (
              <StoreLink key={link.label} link={link} />
            ))}
          </StoreLinkGroupBox>
        }
      >
        <ProjectBox>
          <LogoBox>
            <Image
              src="/music-digging/logo-52.png"
              width={132}
              height={132}
              alt="52!"
            />
            <Box>
              <Typography component="p" variant="display2/bold">
                {musicDiggingProject.title}
              </Typography>
              <Typography component="p" variant="body2/reading/regular">
                {musicDiggingProject.subtitle}
              </Typography>
            </Box>
          </LogoBox>
          <SupportGridBox>
            {supportItems.map((item) => (
              <SupportCardBox key={item.index}>
                <Typography component="span" variant="label2/bold">
                  {item.index}
                </Typography>
                <Typography component="h3" variant="heading2/bold">
                  {item.title}
                </Typography>
                <Typography component="p" variant="body2/reading/regular">
                  {item.description}
                </Typography>
              </SupportCardBox>
            ))}
          </SupportGridBox>
          <TagListBox aria-label="52! 프로젝트 태그">
            {musicDiggingProject.tags.map((tag) => (
              <TagBox key={tag}>{tag}</TagBox>
            ))}
          </TagListBox>
        </ProjectBox>
      </SectionShell>
    </DarkBandBox>
  );
}

const DarkBandBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.vars.palette.background.screen.alternative,
}));

const StoreLinkGroupBox = styled("nav")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const ProjectBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(6),
  minWidth: 0,
}));

const LogoBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(4),
  minWidth: 0,
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.general,
  },
  "& p:last-child": {
    color: theme.vars.palette.text.alternative,
  },
  [theme.breakpoints.down("sm")]: {
    alignItems: "flex-start",
    flexDirection: "column",
  },
}));

const SupportGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: theme.spacing(4),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const SupportCardBox = styled("article")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(3),
  minWidth: 0,
  minHeight: 220,
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.fill.alternative,
  "& span": {
    color: theme.vars.palette.text.assistive,
  },
  "& h3": {
    margin: 0,
    color: theme.vars.palette.text.general,
  },
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.alternative,
  },
  [theme.breakpoints.down("md")]: {
    minHeight: 0,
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
  border: `1px solid ${theme.vars.palette.line.heavy}`,
  borderRadius: 8,
  color: theme.vars.palette.text.alternative,
  ...theme.typography["caption1/bold"],
}));
