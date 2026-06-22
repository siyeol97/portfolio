import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import MuiProvider from "@/components/providers/MuiProvider";
import "./globals.css";

const pretendard = localFont({
  src: "./fonts/pretendard/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: "이름 Placeholder | 프론트엔드 포트폴리오",
  description:
    "지원 포지션, 핵심 프로젝트, 문제 해결 방식을 요약하는 메타 설명 Placeholder",
  openGraph: {
    title: "이름 Placeholder | 프론트엔드 포트폴리오",
    description:
      "대표 프로젝트와 검증 가능한 프론트엔드 경험을 소개하는 Open Graph 설명 Placeholder",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={pretendard.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Design system provider */}
        <MuiProvider>
          {children}
          {/* Vercel analytics */}
          <Analytics />
        </MuiProvider>
      </body>
    </html>
  );
}
