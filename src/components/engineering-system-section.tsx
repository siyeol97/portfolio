"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { engineeringMethods } from "@/data/portfolio";
import SectionShell from "./section-shell";

export default function EngineeringSystemSection() {
  return (
    <SectionShell
      id="engineering"
      index="07"
      eyebrow="Engineering Foundation Placeholder"
      title="기술 나열보다 반복 가능한 품질 루프를 보여주는 영역 Placeholder입니다."
      description="제품 구현을 어떤 기준으로 설계하고 검증했는지 정리할 설명 문구 Placeholder입니다."
    >
      <MethodGridBox>
        {engineeringMethods.map((method) => (
          <MethodCardBox key={method.title}>
            <Typography component="h3" variant="heading2/bold">
              {method.title}
            </Typography>
            <MethodBlockBox>
              <Typography component="strong" variant="label2/bold">
                문제
              </Typography>
              <Typography component="p" variant="body2/reading/regular">
                {method.problem}
              </Typography>
            </MethodBlockBox>
            <MethodBlockBox>
              <Typography component="strong" variant="label2/bold">
                구조
              </Typography>
              <Typography component="p" variant="body2/reading/regular">
                {method.structure}
              </Typography>
            </MethodBlockBox>
            <SignalBox>{method.verification}</SignalBox>
          </MethodCardBox>
        ))}
      </MethodGridBox>
    </SectionShell>
  );
}

const MethodGridBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: theme.spacing(4),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

const MethodCardBox = styled("article")(({ theme }) => ({
  display: "grid",
  gridTemplateRows: "auto 1fr 1fr auto",
  gap: theme.spacing(4),
  minWidth: 0,
  minHeight: 360,
  padding: theme.spacing(5),
  border: `1px solid ${theme.vars.palette.line.general}`,
  borderRadius: 8,
  backgroundColor: theme.vars.palette.background.screen.general,
  "& h3": {
    margin: 0,
    color: theme.vars.palette.text.heavy,
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: 0,
  },
}));

const MethodBlockBox = styled(Box)(({ theme }) => ({
  display: "grid",
  alignContent: "start",
  gap: theme.spacing(1.5),
  minWidth: 0,
  "& strong": {
    color: theme.vars.palette.text.heavy,
  },
  "& p": {
    margin: 0,
    color: theme.vars.palette.text.neutral,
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
