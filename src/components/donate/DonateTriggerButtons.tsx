"use client";

import type { ButtonHTMLAttributes } from "react";
import { useDonateModal } from "./DonateModalContext";

type GiveProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick"> & {
  initialAmount?: string;
};

export function GiveDonateButton({ initialAmount, children, ...rest }: GiveProps) {
  const { openGive } = useDonateModal();
  return (
    <button {...rest} type="button" onClick={() => openGive(initialAmount)}>
      {children}
    </button>
  );
}

type CareProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick">;

export function CareDonateButton({ children, ...rest }: CareProps) {
  const { openCare } = useDonateModal();
  return (
    <button {...rest} type="button" onClick={() => openCare()}>
      {children}
    </button>
  );
}
