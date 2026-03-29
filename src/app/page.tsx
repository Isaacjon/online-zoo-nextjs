import { LandingMain } from "@/modules/landing";
import { loadLandingData } from "@/modules/landing/loadLandingData";

export default async function Home() {
  const { petsInitial, feedbackInitial } = await loadLandingData();
  return (
    <LandingMain petsInitial={petsInitial} feedbackInitial={feedbackInitial} />
  );
}
