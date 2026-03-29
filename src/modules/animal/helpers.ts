import type { Camera, PetDetail } from "@/lib/api/types";
import { getPetCommonNameFromSlug, getPetSlug } from "@/lib/pet-slug";

export const ASSETS_BASE = "/assets";
export const STREAM_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
export const ERROR_MESSAGE = "Something went wrong. Please, refresh the page";
export const STREAM_TITLE_DEFAULT = "Live Cams";

enum MapIcon {
  Panda = "panda",
  Lemur = "lemur",
  Gorilla = "gorilla",
  Eagle = "eagle",
  Alligator = "alligator",
  Tiger = "tiger",
  Coala = "coala",
  Lion = "lion",
}

const SLUG_TO_MAP_ICON: Record<string, MapIcon> = {
  panda: MapIcon.Panda,
  lemur: MapIcon.Lemur,
  gorilla: MapIcon.Gorilla,
  eagle: MapIcon.Eagle,
  alligator: MapIcon.Alligator,
  tiger: MapIcon.Tiger,
  koala: MapIcon.Coala,
  lion: MapIcon.Lion,
};

export function getMapIcon(slug: string): string {
  const icon = SLUG_TO_MAP_ICON[slug] ?? MapIcon.Panda;
  return `${ASSETS_BASE}/icons/map/${icon}.svg`;
}

export function getMainCamPath(slug: string): string {
  return `${ASSETS_BASE}/images/zoos/${slug}/main-cam.jpg`;
}

export function getPetImagePath(slug: string): string {
  return `${ASSETS_BASE}/images/pets/${slug}.jpg`;
}

export function getAdditionalCamPaths(slug: string): string[] {
  const base = `${ASSETS_BASE}/images/zoos/${slug}`;
  return [`${base}/additional-cam-1.jpg`, `${base}/additional-cam-2.jpg`, `${base}/additional-cam-3.jpg`];
}

export function formatStreamTitle(commonName: string): string {
  return `Live ${commonName} Cams`;
}

export function getInstantStreamTitle(searchParams: URLSearchParams): string {
  const commonNameParam = searchParams.get("commonName");
  const slugParam = searchParams.get("animal");
  if (commonNameParam) return formatStreamTitle(decodeURIComponent(commonNameParam));
  if (slugParam) {
    const fallback = getPetCommonNameFromSlug(slugParam);
    if (fallback) return formatStreamTitle(fallback);
  }
  return STREAM_TITLE_DEFAULT;
}

export function buildAnimalPageUrl(slug: string): string {
  const commonName = getPetCommonNameFromSlug(slug);
  const commonNameParam = commonName ? `&commonName=${encodeURIComponent(commonName)}` : "";
  return `/animal?animal=${slug}${commonNameParam}`;
}

export function parseUrlSpecies(
  cameras: Camera[],
  searchParams: URLSearchParams
): { slug: string; petId: number; needsDefaultSlug: boolean } {
  const animalParam = searchParams.get("animal");
  const validSlugs = new Set(cameras.map((c) => getPetSlug(c.petId)));
  const slug =
    animalParam && validSlugs.has(animalParam) ? animalParam : getPetSlug(cameras[0]!.petId);
  const camera = cameras.find((c) => getPetSlug(c.petId) === slug);
  const petId = camera?.petId ?? cameras[0]!.petId;
  return { slug, petId, needsDefaultSlug: !animalParam };
}

export function factsListClass(slug: string): string {
  const map: Record<string, string> = {
    panda: "facts__list--panda",
    eagle: "facts__list--eagle",
    gorilla: "facts__list--gorilla",
    lemur: "facts__list--lemur",
  };
  return map[slug] ?? "facts__list--panda";
}

export type MapModalTarget = { lat: number; lng: number; petName: string };

export function petPageTitle(petDetail: PetDetail | null): string {
  return petDetail ? `${petDetail.commonName} - Online Zoo animals` : "Online Zoo animals";
}
