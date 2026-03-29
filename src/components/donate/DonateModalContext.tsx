"use client";

import { createContext, useContext } from "react";

export type DonateModalApi = {
  openGive: (initialAmount?: string) => void;
  openCare: () => void;
};

const DonateModalContext = createContext<DonateModalApi | null>(null);

export function useDonateModal(): DonateModalApi {
  const ctx = useContext(DonateModalContext);
  if (!ctx) {
    throw new Error("useDonateModal must be used within DonateModalProvider");
  }
  return ctx;
}

export { DonateModalContext };
