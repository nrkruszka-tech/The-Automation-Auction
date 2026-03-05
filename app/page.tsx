"use client";

import Link from "next/link";
import { useState } from "react";
import { COMPANIES } from "@/data/game-data";
import { getCompanyTheme, getCompanyThemeStyle } from "@/lib/company-theme";
import { CompanyName } from "@/lib/types";

type RuleKey = "Budget" | "Consultants" | "Scoring";

const RULE_CONTENT: Record<RuleKey, string> = {
  Budget:
    "Spend up to $75M. You cannot invest in a technology if it would push your remaining budget below $0.",
  Consultants:
    "Each team can unlock only 2 consultant responses, so use them for uncertain decisions.",
  Scoring:
    "Final score = Great technologies selected / total Great technologies available for your company."
};

const INDUSTRY_INSIGHTS: Record<CompanyName, string> = {
  "Coca-Cola":
    "Global beverage companies depend heavily on predictive analytics, supply chain automation, and consumer marketing technologies to manage global demand and optimize distribution. Prioritize technologies that improve planning accuracy and network efficiency.",
  "Goldman Sachs":
    "Investment banks gain the most value from AI automation, predictive analytics, and cybersecurity to process financial data, automate trading, and protect sensitive financial systems. Prioritize technologies that reduce cycle time without increasing risk.",
  "4 Hands Brewing":
    "Craft breweries benefit most from supply chain automation, predictive analytics, and marketing technology to forecast demand, manage distribution, and strengthen brand engagement. Prioritize technologies that improve production flow and local demand visibility.",
  BlackRock:
    "Asset management firms rely heavily on AI automation, predictive analytics, blockchain infrastructure, and cybersecurity to analyze markets and manage large investment portfolios. Prioritize technologies that scale research and reporting securely.",
  Apple:
    "Technology companies create competitive advantage through AI development, AR/VR innovation, and predictive analytics that enhance user experience and product ecosystems. Prioritize technologies that strengthen product quality and ecosystem performance.",
  Caterpillar:
    "Manufacturing and heavy equipment companies gain the greatest value from robotics, digital twin modeling, and smart manufacturing technologies that optimize production and equipment performance. Prioritize technologies that increase uptime and operational control.",
  Nike:
    "Global apparel brands benefit most from predictive analytics, personalized marketing AI, and AR/VR customer experiences to strengthen consumer engagement and demand forecasting. Prioritize technologies that speed demand response and inventory decisions."
};

export default function LandingPage() {
  const [activeRule, setActiveRule] = useState<RuleKey>("Budget");
  const [previewCompany, setPreviewCompany] = useState<CompanyName | "">("");

  const themeStyle = getCompanyThemeStyle(getCompanyTheme(previewCompany));
  const activeInsight = previewCompany ? INDUSTRY_INSIGHTS[previewCompany] : null;

  return (
    <main className="app-wrap px-4 py-6 md:px-8 md:py-10" style={themeStyle}>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <header className="theme-panel rounded-3xl p-6 shadow-soft md:p-8">
          <span className="theme-chip px-3 py-1 text-xs uppercase tracking-wide">
            Automation Auction
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Build the strongest-fit portfolio.
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-700">
            Step into the role of a technology strategist and allocate a $75M budget across emerging technologies to maximize industry fit.
          </p>
          <p className="mt-2 max-w-3xl text-base text-slate-700">
            Make the right technology bets to win the simulation.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="theme-chip px-3 py-1">$75M budget cap</span>
            <span className="theme-chip px-3 py-1">2 consultant responses</span>
            <span className="theme-chip px-3 py-1">Score by Great-fit ratio</span>
          </div>

          <div className="mt-6">
            <Link
              href="/select-company"
              className="theme-solid-btn inline-flex rounded-xl px-5 py-3 text-sm font-semibold transition"
            >
              Start Game
            </Link>
          </div>
        </header>

        <section>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="theme-label text-xs font-semibold uppercase tracking-wide">Rules + Theme Preview</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {(Object.keys(RULE_CONTENT) as RuleKey[]).map((ruleKey) => (
                <button
                  key={ruleKey}
                  type="button"
                  onClick={() => setActiveRule(ruleKey)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    activeRule === ruleKey
                      ? "theme-outline-btn"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {ruleKey}
                </button>
              ))}
            </div>

            <div className="theme-panel mt-3 rounded-xl p-4 text-sm leading-relaxed text-slate-700">
              {RULE_CONTENT[activeRule]}
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Company Color Preview
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {COMPANIES.map((company) => (
                <button
                  key={company}
                  type="button"
                  onClick={() => setPreviewCompany(company)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    previewCompany === company
                      ? "theme-outline-btn"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {company}
                </button>
              ))}
            </div>

            <div
              key={previewCompany || "no-company-selected"}
              className="mt-3 animate-lift-in rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="theme-label text-xs font-semibold uppercase tracking-wide">
                Industry Insight
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <span className="mr-1" aria-hidden="true">
                  {previewCompany ? "📊" : "💡"}
                </span>
                {activeInsight ?? "Select a company to view industry insight."}
              </p>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
