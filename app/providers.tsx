"use client";

import { ReactNode } from "react";
import { GameProvider } from "@/lib/game-context";

export const Providers = ({ children }: { children: ReactNode }) => {
  return <GameProvider>{children}</GameProvider>;
};
