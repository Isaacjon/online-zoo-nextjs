import { getFeedback, getPets } from "@/lib/api/api";
import type { LandingFeedbackInitial, LandingPetsInitial } from "./landingServerTypes";

const SERVER_FETCH_OPTS = { next: { revalidate: 60 } as const };

export async function loadLandingData(): Promise<{
  petsInitial: LandingPetsInitial;
  feedbackInitial: LandingFeedbackInitial;
}> {
  const [petsRes, feedbackRes] = await Promise.all([
    getPets(SERVER_FETCH_OPTS).catch(() => null),
    getFeedback(SERVER_FETCH_OPTS).catch(() => null),
  ]);

  const pets = petsRes?.data ?? [];
  const petsInitial: LandingPetsInitial =
    pets.length > 0 ? { status: "ok", pets } : { status: "error" };

  const items = feedbackRes?.data ?? [];
  const feedbackInitial: LandingFeedbackInitial =
    items.length > 0 ? { status: "ok", items } : { status: "error" };

  return { petsInitial, feedbackInitial };
}
