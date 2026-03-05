import { CSSProperties } from "react";
import { CompanyName } from "@/lib/types";

type CompanyTheme = {
  accent50: string;
  accent100: string;
  accent200: string;
  accent500: string;
  accent700: string;
  glow: string;
};

const DEFAULT_THEME: CompanyTheme = {
  accent50: "#EFF6FF",
  accent100: "#DBEAFE",
  accent200: "#BFDBFE",
  accent500: "#3B82F6",
  accent700: "#1D4ED8",
  glow: "rgba(59, 130, 246, 0.24)"
};

const COMPANY_THEMES: Record<CompanyName, CompanyTheme> = {
  "Coca-Cola": {
    accent50: "#FFF1F2",
    accent100: "#FFE4E6",
    accent200: "#FECDD3",
    accent500: "#F43F5E",
    accent700: "#BE123C",
    glow: "rgba(244, 63, 94, 0.25)"
  },
  "Goldman Sachs": {
    accent50: "#EFF6FF",
    accent100: "#DBEAFE",
    accent200: "#BFDBFE",
    accent500: "#2563EB",
    accent700: "#1D4ED8",
    glow: "rgba(37, 99, 235, 0.25)"
  },
  "4 Hands Brewing": {
    accent50: "#FFF7ED",
    accent100: "#FFEDD5",
    accent200: "#FED7AA",
    accent500: "#F97316",
    accent700: "#C2410C",
    glow: "rgba(249, 115, 22, 0.24)"
  },
  BlackRock: {
    accent50: "#ECFEFF",
    accent100: "#CFFAFE",
    accent200: "#A5F3FC",
    accent500: "#06B6D4",
    accent700: "#0E7490",
    glow: "rgba(6, 182, 212, 0.24)"
  },
  Apple: {
    accent50: "#F1F5F9",
    accent100: "#E2E8F0",
    accent200: "#CBD5E1",
    accent500: "#64748B",
    accent700: "#334155",
    glow: "rgba(100, 116, 139, 0.25)"
  },
  Caterpillar: {
    accent50: "#FFFBEB",
    accent100: "#FEF3C7",
    accent200: "#FDE68A",
    accent500: "#F59E0B",
    accent700: "#B45309",
    glow: "rgba(245, 158, 11, 0.26)"
  },
  Nike: {
    accent50: "#FFF7ED",
    accent100: "#FFEDD5",
    accent200: "#FED7AA",
    accent500: "#EA580C",
    accent700: "#9A3412",
    glow: "rgba(234, 88, 12, 0.25)"
  }
};

export const getCompanyTheme = (
  company: CompanyName | null | ""
): CompanyTheme => {
  if (!company) {
    return DEFAULT_THEME;
  }

  return COMPANY_THEMES[company] ?? DEFAULT_THEME;
};

export const getCompanyThemeStyle = (theme: CompanyTheme): CSSProperties => {
  return {
    "--company-accent-50": theme.accent50,
    "--company-accent-100": theme.accent100,
    "--company-accent-200": theme.accent200,
    "--company-accent-500": theme.accent500,
    "--company-accent-700": theme.accent700,
    "--company-accent-glow": theme.glow
  } as CSSProperties;
};
