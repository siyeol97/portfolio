import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const pretendard = localFont({
  src: "./fonts/pretendard/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siyeol Lee | Frontend Portfolio",
  description:
    "SITI 사용자 웹, React Native WebView 앱 셸, 내부 운영 어드민을 0부터 구축한 Frontend Developer 포트폴리오",
  openGraph: {
    title: "Siyeol Lee | Frontend Portfolio",
    description:
      "SITI 0 to 1, WebView 앱 경험, 내부 운영 어드민, VOC 기반 문제 해결, FE Agent 작업 환경",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
