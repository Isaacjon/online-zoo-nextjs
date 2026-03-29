import type { Feedback, Pet } from "@/lib/api/types";

export type LandingPetsInitial =
  | { status: "ok"; pets: Pet[] }
  | { status: "error" };

export type LandingFeedbackInitial =
  | { status: "ok"; items: Feedback[] }
  | { status: "error" };
