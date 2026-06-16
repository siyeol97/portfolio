import Image from "next/image";
import type { StoreLink as StoreLinkData } from "@/data/portfolio";

type StoreLinkProps = {
  link: StoreLinkData;
  tone?: "light" | "dark";
};

const storeIconSrc: Record<StoreLinkData["icon"], string> = {
  apple: "/store/apple.svg",
  "google-play": "/store/google-play.svg",
};

export function StoreLink({ link, tone = "light" }: StoreLinkProps) {
  return (
    <a
      className={`store-link store-link--${tone}`}
      data-store-icon={link.icon}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      title={link.label}
    >
      <Image
        className="store-link__icon"
        src={storeIconSrc[link.icon]}
        width={24}
        height={24}
        alt=""
      />
    </a>
  );
}
