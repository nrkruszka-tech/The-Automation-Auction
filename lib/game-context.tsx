"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useState
} from "react";
import { CONSULTANT_TOKEN_LIMIT, TOTAL_BUDGET } from "@/data/game-data";
import { CompanyName } from "@/lib/types";

type GameContextValue = {
  selectedCompany: CompanyName | null;
  selectedTechnologyIds: string[];
  consultedTechnologyIds: string[];
  remainingBudget: number;
  remainingConsultantTokens: number;
  strategySubmitted: boolean;
  setCompany: (company: CompanyName) => void;
  investInTechnology: (technologyId: string, cost: number) => boolean;
  unlockConsultantResponse: (technologyId: string) => boolean;
  removeTechnology: (technologyId: string, cost: number) => void;
  submitStrategy: () => void;
  resetGame: () => void;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCompany, setSelectedCompany] = useState<CompanyName | null>(null);
  const [selectedTechnologyIds, setSelectedTechnologyIds] = useState<string[]>([]);
  const [consultedTechnologyIds, setConsultedTechnologyIds] = useState<string[]>([]);
  const [remainingBudget, setRemainingBudget] = useState(TOTAL_BUDGET);
  const [strategySubmitted, setStrategySubmitted] = useState(false);
  const remainingConsultantTokens = CONSULTANT_TOKEN_LIMIT - consultedTechnologyIds.length;

  const setCompany = (company: CompanyName) => {
    setSelectedCompany(company);
    setSelectedTechnologyIds([]);
    setConsultedTechnologyIds([]);
    setRemainingBudget(TOTAL_BUDGET);
    setStrategySubmitted(false);
  };

  const investInTechnology = (technologyId: string, cost: number) => {
    if (selectedTechnologyIds.includes(technologyId)) {
      return false;
    }

    if (remainingBudget - cost < 0) {
      return false;
    }

    setSelectedTechnologyIds((current) => [...current, technologyId]);
    setRemainingBudget((current) => current - cost);
    return true;
  };

  const unlockConsultantResponse = (technologyId: string) => {
    if (consultedTechnologyIds.includes(technologyId)) {
      return true;
    }

    if (consultedTechnologyIds.length >= CONSULTANT_TOKEN_LIMIT) {
      return false;
    }

    setConsultedTechnologyIds((current) => [...current, technologyId]);
    return true;
  };

  const removeTechnology = (technologyId: string, cost: number) => {
    if (!selectedTechnologyIds.includes(technologyId)) {
      return;
    }

    setSelectedTechnologyIds((current) =>
      current.filter((selectedId) => selectedId !== technologyId)
    );
    setRemainingBudget((current) => current + cost);
  };

  const submitStrategy = () => {
    setStrategySubmitted(true);
  };

  const resetGame = () => {
    setSelectedCompany(null);
    setSelectedTechnologyIds([]);
    setConsultedTechnologyIds([]);
    setRemainingBudget(TOTAL_BUDGET);
    setStrategySubmitted(false);
  };

  const value: GameContextValue = {
    selectedCompany,
    selectedTechnologyIds,
    consultedTechnologyIds,
    remainingBudget,
    remainingConsultantTokens,
    strategySubmitted,
    setCompany,
    investInTechnology,
    unlockConsultantResponse,
    removeTechnology,
    submitStrategy,
    resetGame
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGame must be used within GameProvider");
  }

  return context;
};
