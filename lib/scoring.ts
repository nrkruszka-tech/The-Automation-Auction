import { COMPANY_CONTEXT, FIT_MATRIX, TECHNOLOGY_BY_ID } from "@/data/game-data";
import { COMPANY_RESEARCH } from "@/data/research-data";
import { CompanyName, FitRating, GameResults } from "@/lib/types";

export const getRatingClass = (rating: FitRating) => {
  if (rating === "Great") {
    return "bg-emerald-100 text-emerald-700 border-emerald-200";
  }

  if (rating === "Good") {
    return "bg-amber-100 text-amber-700 border-amber-200";
  }

  return "bg-rose-100 text-rose-700 border-rose-200";
};

export const getEvaluationBand = (scorePercent: number) => {
  if (scorePercent >= 90) {
    return "Excellent Strategy";
  }

  if (scorePercent >= 60) {
    return "Strong Strategy";
  }

  if (scorePercent >= 30) {
    return "Moderate Strategy";
  }

  return "Weak Strategy";
};

export const getExplanation = (
  company: CompanyName,
  technologyId: string,
  rating: FitRating
) => {
  const research = COMPANY_RESEARCH[company]?.[technologyId];
  if (research?.justification) {
    return research.justification;
  }

  const technology = TECHNOLOGY_BY_ID[technologyId];
  const context = COMPANY_CONTEXT[company];

  if (!technology) {
    return "This selection could not be evaluated because the technology mapping is missing.";
  }

  if (rating === "Great") {
    return `${company} gets high strategic value here because ${technology.valueFocus}. This directly aligns with ${context}.`;
  }

  if (rating === "Good") {
    return `This can still help ${company}, but it is a secondary priority. It supports ${context} without being the highest-impact automation option.`;
  }

  return `This is a weak fit for ${company}. The core value is ${technology.valueFocus}, which is less aligned with ${context}.`;
};

export const getConsultantResponse = (
  company: CompanyName,
  technologyId: string
) => {
  const research = COMPANY_RESEARCH[company]?.[technologyId];
  if (research?.consultantResponse) {
    return research.consultantResponse;
  }

  const rating = FIT_MATRIX[company][technologyId];
  const technology = TECHNOLOGY_BY_ID[technologyId];

  if (!rating || !technology) {
    return "Consultant response is unavailable for this technology.";
  }

  const strategyHint =
    rating === "Great"
      ? "Consultant Recommendation: High-priority option. If budget permits, this should be one of your core picks."
      : rating === "Good"
        ? "Consultant Recommendation: Medium-priority option. Consider this after securing your strongest Great-fit technologies."
        : "Consultant Recommendation: Low-priority option. Preserve budget for technologies with stronger industry fit.";

  return `Industry Fit: ${rating}. ${getExplanation(
    company,
    technologyId,
    rating
  )} ${strategyHint}`;
};

const toTitleCase = (value: string) =>
  value
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

const inferTitleFromUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const slug = decodeURIComponent(parts[parts.length - 1] ?? "web-page");
    return toTitleCase(slug.replace(/[-_]/g, " ").replace(/\.[a-z0-9]+$/i, ""));
  } catch {
    return "Web page";
  }
};

const inferSiteNameFromUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const site = host.split(".")[0]?.replace(/[-_]/g, " ") ?? "Source";
    return toTitleCase(site);
  } catch {
    return "Source";
  }
};

export const formatApaCitation = (url: string, note = "") => {
  const siteName = inferSiteNameFromUrl(url);
  const title = inferTitleFromUrl(url);
  const noteSuffix = note ? ` [${note}]` : "";
  return `${siteName}. (n.d.). ${title}.${noteSuffix} ${url}`;
};

export const getCompanyCitations = (company: CompanyName) => {
  const entries = Object.values(COMPANY_RESEARCH[company] ?? {});
  const seen = new Set<string>();
  const citations: { url: string; citation: string }[] = [];

  for (const entry of entries) {
    for (const link of entry.links) {
      if (!link.url || seen.has(link.url)) {
        continue;
      }
      seen.add(link.url);
      citations.push({
        url: link.url,
        citation: formatApaCitation(link.url, link.note)
      });
    }
  }

  return citations;
};

export const calculateResults = (
  company: CompanyName,
  selectedIds: string[]
): GameResults => {
  const ratingsForCompany = FIT_MATRIX[company];

  const totalGreatAvailable = Object.values(ratingsForCompany).filter(
    (rating) => rating === "Great"
  ).length;

  const greatSelected = selectedIds.filter(
    (technologyId) => ratingsForCompany[technologyId] === "Great"
  ).length;

  const score = totalGreatAvailable === 0 ? 0 : greatSelected / totalGreatAvailable;
  const scorePercent = Math.round(score * 100);

  return {
    selectedIds,
    greatSelected,
    totalGreatAvailable,
    score,
    scorePercent
  };
};
