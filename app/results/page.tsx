"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ScorePill } from "@/components/score-pill";
import {
  CONSULTANT_TOKEN_LIMIT,
  COMPANY_OBJECTIVES,
  FIT_MATRIX,
  TECHNOLOGIES,
  TECHNOLOGY_BY_ID
} from "@/data/game-data";
import { useGame } from "@/lib/game-context";
import { getCompanyTheme, getCompanyThemeStyle } from "@/lib/company-theme";
import {
  calculateResults,
  getCompanyCitations,
  getEvaluationBand,
  getExplanation
} from "@/lib/scoring";

export default function ResultsPage() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const router = useRouter();
  const {
    selectedCompany,
    selectedTechnologyIds,
    consultedTechnologyIds,
    strategySubmitted,
    resetGame
  } = useGame();

  useEffect(() => {
    if (!selectedCompany) {
      router.replace("/select-company");
      return;
    }

    if (!strategySubmitted) {
      router.replace("/invest");
    }
  }, [selectedCompany, strategySubmitted, router]);

  const results = useMemo(() => {
    if (!selectedCompany) {
      return null;
    }

    return calculateResults(selectedCompany, selectedTechnologyIds);
  }, [selectedCompany, selectedTechnologyIds]);

  if (!selectedCompany || !strategySubmitted || !results) {
    return null;
  }

  const evaluationBand = getEvaluationBand(results.scorePercent);
  const companyObjective = COMPANY_OBJECTIVES[selectedCompany];
  const themeStyle = getCompanyThemeStyle(getCompanyTheme(selectedCompany));
  const companyCitations = getCompanyCitations(selectedCompany);

  return (
    <main className="app-wrap p-6 md:p-10" style={themeStyle}>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="theme-panel rounded-3xl p-6 shadow-soft md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <span className="theme-chip px-3 py-1 text-xs uppercase tracking-wide">Results</span>
              <h1 className="mt-3 text-3xl font-bold text-ink md:text-4xl">{selectedCompany}</h1>
              <p className="theme-label mt-4 text-xs font-semibold uppercase tracking-wide">
                Key Objective
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 md:text-base">
                {companyObjective}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Strategy Evaluation</p>
              <p className="theme-label mt-1 text-lg font-bold">{evaluationBand}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Great Picks</p>
            <p className="mt-2 text-2xl font-bold text-ink">
              {results.greatSelected}/{results.totalGreatAvailable}
            </p>
          </article>
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Selected Technologies</p>
            <p className="mt-2 text-2xl font-bold text-ink">{results.selectedIds.length}</p>
          </article>
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Consultant Used</p>
            <p className="theme-label mt-2 text-2xl font-bold">
              {consultedTechnologyIds.length}/{CONSULTANT_TOKEN_LIMIT}
            </p>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-ink">
              {showAllAnswers ? `All Answers for ${selectedCompany}` : "Selected Technologies and Explanations"}
            </h2>
            <button
              type="button"
              onClick={() => setShowAllAnswers((current) => !current)}
              className="theme-outline-btn rounded-xl border px-4 py-2 text-sm font-semibold transition"
            >
              {showAllAnswers ? "Show Selected Answers" : "Show All Answers"}
            </button>
          </div>

          {showAllAnswers ? (
            <ul className="mt-4 space-y-3">
              {TECHNOLOGIES.map((technology) => {
                const rating = FIT_MATRIX[selectedCompany][technology.id];

                return (
                  <li key={`answer-${technology.id}`} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-base font-semibold text-ink">{technology.name}</h3>
                      <ScorePill rating={rating} />
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      <span className="font-semibold text-slate-700">Investment Grade:</span> {rating}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {getExplanation(selectedCompany, technology.id, rating)}
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : results.selectedIds.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600">No technologies were selected.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {results.selectedIds.map((technologyId) => {
                const technology = TECHNOLOGY_BY_ID[technologyId];
                const rating = FIT_MATRIX[selectedCompany][technologyId];

                if (!technology || !rating) {
                  return null;
                }

                return (
                  <li key={technologyId} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-base font-semibold text-ink">{technology.name}</h3>
                      <div className="flex items-center gap-2">
                        <ScorePill rating={rating} />
                        {consultedTechnologyIds.includes(technologyId) ? (
                          <span className="theme-chip border px-2.5 py-1 text-xs">Consulted</span>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      <span className="font-semibold text-slate-700">Investment Grade:</span> {rating}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {getExplanation(selectedCompany, technologyId, rating)}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {showCitations ? (
          <section className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-ink">
              APA Citations for {selectedCompany}
            </h2>
            {companyCitations.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">No citations available.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {companyCitations.map((citation) => (
                  <li
                    key={citation.url}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700"
                  >
                    <a
                      href={citation.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-slate-300 underline-offset-2 hover:decoration-slate-600"
                    >
                      {citation.citation}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : null}

        <footer className="flex flex-wrap gap-3">
          <Link
            href="/invest"
            className="theme-outline-btn rounded-xl border px-5 py-3 text-sm font-semibold transition"
          >
            Adjust Investments
          </Link>
          <button
            type="button"
            onClick={() => setShowCitations((current) => !current)}
            className="theme-outline-btn rounded-xl border px-5 py-3 text-sm font-semibold transition"
          >
            {showCitations ? "Hide APA Citations" : "Show APA Citations"}
          </button>
          <Link
            href="/"
            onClick={resetGame}
            className="theme-solid-btn rounded-xl px-5 py-3 text-sm font-semibold transition"
          >
            Start New Game
          </Link>
        </footer>
      </section>
    </main>
  );
}
