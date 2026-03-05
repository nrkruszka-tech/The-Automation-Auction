"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { COMPANIES, COMPANY_OBJECTIVES } from "@/data/game-data";
import { useGame } from "@/lib/game-context";
import { getCompanyTheme, getCompanyThemeStyle } from "@/lib/company-theme";
import { CompanyName } from "@/lib/types";

export default function SelectCompanyPage() {
  const router = useRouter();
  const { selectedCompany, setCompany } = useGame();
  const [company, setCompanyChoice] = useState<CompanyName | "">(selectedCompany ?? "");

  const isStartDisabled = useMemo(() => company === "", [company]);
  const selectedObjective = company ? COMPANY_OBJECTIVES[company] : null;
  const theme = getCompanyTheme(company);
  const themeStyle = getCompanyThemeStyle(theme);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!company) {
      return;
    }

    setCompany(company);
    router.push("/invest");
  };

  return (
    <main className="app-wrap flex min-h-screen items-center justify-center p-6" style={themeStyle}>
      <section className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-soft md:p-10">
        <span className="theme-chip mb-4 px-3 py-1 text-xs uppercase tracking-wide">
          Team Setup
        </span>
        <h1 className="text-3xl font-bold text-ink md:text-4xl">Choose Your Company</h1>
        <p className="mt-2 text-sm text-slate-600 md:text-base">
          Pick one company, review the key objective, and then build an automation strategy that matches it.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-slate-700" htmlFor="company">
            Company
          </label>
          <select
            id="company"
            value={company}
            onChange={(event) => setCompanyChoice(event.target.value as CompanyName)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="">Select a company</option>
            {COMPANIES.map((companyName) => (
              <option key={companyName} value={companyName}>
                {companyName}
              </option>
            ))}
          </select>

          {selectedObjective ? (
            <div className="theme-panel rounded-2xl p-4">
              <p className="theme-label text-xs font-semibold uppercase tracking-wide">
                Key Objective
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{selectedObjective}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-500">
              Select a company to preview its objective.
            </div>
          )}

          <button
            type="submit"
            disabled={isStartDisabled}
            className="theme-solid-btn rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
          >
            Start Investing
          </button>
        </form>
      </section>
    </main>
  );
}
