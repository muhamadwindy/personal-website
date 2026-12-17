"use client";
import { useLanguage } from "@/components/LanguageProvider";
import i18n from "@/data/i18n";
import HomeBlend from "@/components/home/HomeBlend";

export default function HomePage() {
  const { lang } = useLanguage();
  return <HomeBlend t={i18n[lang].home} />;
}
