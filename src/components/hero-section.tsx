"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Boxes, GitBranch, Smartphone } from "lucide-react";
import { links } from "@/data/portfolio";

const meta = [
  { icon: Smartphone, label: "React Native WebView" },
  { icon: Boxes, label: "내부 운영 어드민" },
  { icon: GitBranch, label: "FE Agent Workflow" },
];

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36 }}
        >
          Frontend Developer · Toss Application Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.05 }}
        >
          공연 티켓 경험을 WebView 앱, 사용자 웹, 내부 운영 도구까지
          연결했습니다.
        </motion.h1>
        <motion.p
          className="hero__copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.12 }}
        >
          SITI의 사용자 웹, React Native 앱 셸, 내부 운영 어드민을 0부터
          구축하고 운영했습니다. VOC에서 발견한 등록 실패, WebView 앱 경험,
          정책 관리 도구, FE 작업 자동화까지 프론트엔드 관점에서 문제를
          구조화했습니다.
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.18 }}
        >
          <a
            className="button-link"
            href={links.sitiAppStore}
            target="_blank"
            rel="noreferrer"
          >
            App Store
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </a>
          <a
            className="button-link"
            href={links.sitiGooglePlay}
            target="_blank"
            rel="noreferrer"
          >
            Google Play
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </a>
        </motion.div>
        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.24 }}
        >
          {meta.map((item) => {
            const Icon = item.icon;
            return (
              <span className="meta-chip" key={item.label}>
                <Icon size={15} strokeWidth={2.5} />
                {item.label}
              </span>
            );
          })}
        </motion.div>
      </div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.52, delay: 0.12 }}
        aria-label="SITI 제품 구조 미리보기"
      >
        <div className="phone-stack">
          <div className="phone-card phone-card--secondary">
            <Image
              src="/siti/add-ticket.png"
              width={360}
              height={640}
              alt="SITI 티켓 직접 등록 화면"
              priority
            />
          </div>
          <div className="phone-card phone-card--primary">
            <Image
              src="/siti/load-ticket.png"
              width={360}
              height={640}
              alt="SITI 예매내역 불러오기 화면"
              priority
            />
          </div>
          <div className="system-card">
            <p className="system-card__title">Frontend Surfaces</p>
            <div className="system-card__row">
              <strong>사용자 웹</strong>
              <span>티켓 등록, 티켓북, 커뮤니티 경험</span>
            </div>
            <div className="system-card__row">
              <strong>앱 셸</strong>
              <span>WebView bridge, Safe Area, token pass</span>
            </div>
            <div className="system-card__row">
              <strong>어드민</strong>
              <span>회차, 정책, 콘텐츠 운영 도구</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
