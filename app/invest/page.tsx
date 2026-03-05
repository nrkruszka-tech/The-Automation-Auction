"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/modal";
import { SelectionPanel } from "@/components/selection-panel";
import { TechnologyCard } from "@/components/technology-card";
import {
  CONSULTANT_TOKEN_LIMIT,
  COMPANY_OBJECTIVES,
  TECHNOLOGIES,
  TOTAL_BUDGET
} from "@/data/game-data";
import { PRODUCT_RESEARCH } from "@/data/research-data";
import { useGame } from "@/lib/game-context";
import { getCompanyTheme, getCompanyThemeStyle } from "@/lib/company-theme";
import { getConsultantResponse } from "@/lib/scoring";
import { Technology } from "@/lib/types";

type ModalState = {
  title: string;
  businessDescription?: string;
  technicalDescription?: string;
  description?: string;
};

export default function InvestmentPage() {
  const router = useRouter();
  const {
    selectedCompany,
    selectedTechnologyIds,
    consultedTechnologyIds,
    remainingBudget,
    remainingConsultantTokens,
    investInTechnology,
    unlockConsultantResponse,
    removeTechnology,
    submitStrategy
  } = useGame();

  const [activeModal, setActiveModal] = useState<ModalState | null>(null);
  const [actionError, setActionError] = useState<string>("");

  useEffect(() => {
    if (!selectedCompany) {
      router.replace("/select-company");
    }
  }, [selectedCompany, router]);

  if (!selectedCompany) {
    return null;
  }

  const selectedCount = selectedTechnologyIds.length;
  const companyObjective = COMPANY_OBJECTIVES[selectedCompany];
  const themeStyle = getCompanyThemeStyle(getCompanyTheme(selectedCompany));

  const handleInvest = (technology: Technology) => {
    const invested = investInTechnology(technology.id, technology.cost);

    if (!invested) {
      if (selectedTechnologyIds.includes(technology.id)) {
        setActionError("Technology already selected.");
      } else {
        setActionError("Not enough remaining budget for this investment.");
      }
      return;
    }

    setActionError("");
  };

  const handleLearnMore = (technology: Technology) => {
    const researchDetails = PRODUCT_RESEARCH[technology.id];
    setActionError("");
    setActiveModal({
      title: technology.name,
      businessDescription:
        researchDetails?.businessDescription ??
        technology.businessDescriptionDetailed ??
        technology.businessDescription,
      technicalDescription:
        researchDetails?.technicalDescription ?? technology.technicalDescription
    });
  };

  const handleConsultant = (technology: Technology) => {
    const alreadyConsulted = consultedTechnologyIds.includes(technology.id);

    if (!alreadyConsulted) {
      const unlocked = unlockConsultantResponse(technology.id);

      if (!unlocked) {
        setActionError(
          "No consultant tokens remaining. Each team can use only 2 consultant responses."
        );
        return;
      }
    }

    setActionError("");
    setActiveModal({
      title: `${technology.name} - Consultant Response`,
      description: getConsultantResponse(selectedCompany, technology.id)
    });
  };

  const handleRemove = (technologyId: string, cost: number) => {
    removeTechnology(technologyId, cost);
    setActionError("");
  };

  const handleSubmit = () => {
    submitStrategy();
    router.push("/results");
  };

  return (
    <main className="app-wrap px-4 py-6 md:px-8 md:py-10" style={themeStyle}>
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="theme-panel rounded-3xl p-6 shadow-soft md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <span className="theme-chip px-3 py-1 text-xs uppercase tracking-wide">
                Active Company
              </span>
              <h1 className="mt-3 text-3xl font-bold text-ink md:text-4xl">{selectedCompany}</h1>
              <p className="theme-label mt-4 text-xs font-semibold uppercase tracking-wide">
                Key Objective
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 md:text-base">
                {companyObjective}
              </p>
            </div>

            <Link
              href="/select-company"
              className="theme-outline-btn rounded-xl border px-4 py-2 text-sm font-semibold transition"
            >
              Switch Company
            </Link>
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total Budget</p>
            <p className="mt-2 text-2xl font-bold text-ink">${TOTAL_BUDGET}M</p>
          </article>
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Remaining Budget</p>
            <p className="theme-label mt-2 text-2xl font-bold">${remainingBudget}M</p>
          </article>
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Selected Technologies</p>
            <p className="mt-2 text-2xl font-bold text-ink">{selectedCount}</p>
          </article>
          <article className="theme-kpi rounded-2xl p-4 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Consultant Tokens</p>
            <p className="theme-label mt-2 text-2xl font-bold">
              {remainingConsultantTokens}/{CONSULTANT_TOKEN_LIMIT}
            </p>
          </article>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-ink">Build Your Automation Portfolio</h2>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                {consultedTechnologyIds.length} consultant responses used
              </span>
            </div>

            {actionError ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {actionError}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {TECHNOLOGIES.map((technology) => {
                const alreadyConsulted = consultedTechnologyIds.includes(technology.id);

                return (
                  <TechnologyCard
                    key={technology.id}
                    technology={technology}
                    alreadySelected={selectedTechnologyIds.includes(technology.id)}
                    canInvest={remainingBudget >= technology.cost}
                    consultantUsed={alreadyConsulted}
                    consultantDisabled={!alreadyConsulted && remainingConsultantTokens === 0}
                    onInvest={handleInvest}
                    onLearnMore={handleLearnMore}
                    onConsultant={handleConsultant}
                  />
                );
              })}
            </div>
          </section>

          <div className="space-y-4">
            <SelectionPanel selectedTechnologyIds={selectedTechnologyIds} onRemove={handleRemove} />

            <button
              type="button"
              onClick={handleSubmit}
              disabled={selectedTechnologyIds.length === 0}
              className="theme-solid-btn w-full rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit Strategy
            </button>
          </div>
        </div>
      </section>

      <Modal
        title={activeModal?.title ?? "Technology Details"}
        isOpen={Boolean(activeModal)}
        onClose={() => setActiveModal(null)}
      >
        {activeModal?.description ? (
          <p>{activeModal.description}</p>
        ) : (
          <div className="space-y-4">
            <section>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Business Description
              </p>
              <p className="mt-1">{activeModal?.businessDescription}</p>
            </section>
            <section>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Technical Description
              </p>
              <p className="mt-1">{activeModal?.technicalDescription}</p>
            </section>
          </div>
        )}
      </Modal>
    </main>
  );
}
