"use client";

import { TECHNOLOGY_BY_ID } from "@/data/game-data";

type SelectionPanelProps = {
  selectedTechnologyIds: string[];
  onRemove: (technologyId: string, cost: number) => void;
};

export const SelectionPanel = ({
  selectedTechnologyIds,
  onRemove
}: SelectionPanelProps) => {
  return (
    <aside className="theme-side-panel h-fit rounded-2xl p-5 shadow-soft lg:sticky lg:top-6">
      <h2 className="text-lg font-semibold text-ink">Selected Technologies</h2>
      {selectedTechnologyIds.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">
          No investments yet. Choose technologies from the grid.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {selectedTechnologyIds.map((technologyId) => {
            const technology = TECHNOLOGY_BY_ID[technologyId];

            if (!technology) {
              return null;
            }

            return (
              <li
                key={technologyId}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-ink">{technology.name}</p>
                  <p className="text-xs text-slate-500">${technology.cost}M</p>
                </div>
                <button
                  type="button"
                  className="theme-outline-btn rounded-md border px-3 py-1 text-xs font-semibold transition"
                  onClick={() => onRemove(technologyId, technology.cost)}
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
};
