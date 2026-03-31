import { getPets } from "@/lib/api/api";
import type { Pet } from "@/lib/api/types";
import { FavoritesMain } from "@/modules/favorites";

export default async function FavoritesPage() {
  let pets: Pet[] = [];
  let hasError = false;

  try {
    const response = await getPets();
    pets = response.data ?? [];
  } catch {
    hasError = true;
  }

  return <FavoritesMain pets={pets} hasError={hasError} />;
}
