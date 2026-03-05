"use client";

import { Technology } from "@/lib/types";

type TechnologyCardProps = {
  technology: Technology;
  canInvest: boolean;
  alreadySelected: boolean;
  consultantUsed: boolean;
  consultantDisabled: boolean;
  onInvest: (technology: Technology) => void;
  onLearnMore: (technology: Technology) => void;
  onConsultant: (technology: Technology) => void;
};

export const TechnologyCard = ({
  technology,
  canInvest,
  alreadySelected,
  consultantUsed,
  consultantDisabled,
  onInvest,
  onLearnMore,
  onConsultant
}: TechnologyCardProps) => {
  return (
    <article
      data-selected={alreadySelected}
      className="tech-card flex h-full animate-lift-in flex-col rounded-2xl p-5"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-ink">{technology.name}</h3>
        <span className="tech-price rounded-full px-2.5 py-1 text-xs font-semibold">
          ${technology.cost}M
        </span>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-slate-600">
        {technology.businessDescription}
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onInvest(technology)}
          disabled={!canInvest || alreadySelected}
          className="theme-solid-btn rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {alreadySelected ? "Selected" : "Invest"}
        </button>
        <button
          type="button"
          onClick={() => onLearnMore(technology)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Learn More
        </button>
        <button
          type="button"
          onClick={() => onConsultant(technology)}
          disabled={consultantDisabled}
          className="theme-outline-btn rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {consultantUsed ? "View Consultant" : "Consultant Response"}
        </button>
      </div>
    </article>
  );
};
