import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";
import { useEffect } from "react";

const FAVORITES_STORAGE_KEY = "online-zoo-favorite-pets";

type FavoritesState = {
  favoritePetIds: number[];
  setFavoritePetIds: (ids: number[]) => void;
  toggleFavoritePet: (petId: number) => boolean;
};

let hasHydratedFavorites = false;

/* ---------------------------------- utils ---------------------------------- */

const canUseStorage = () =>
  typeof window !== "undefined" && typeof localStorage !== "undefined";

const normalizeIds = (value: unknown): number[] => {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.map(Number).filter((id) => Number.isInteger(id) && id > 0),
    ),
  ];
};

function createStorageSync(key: string) {
  const read = (): number[] => {
    if (!canUseStorage()) return [];
    try {
      const raw = localStorage.getItem(key);
      return raw ? normalizeIds(JSON.parse(raw)) : [];
    } catch {
      return [];
    }
  };

  const write = (ids: number[]) => {
    if (!canUseStorage()) return;
    try {
      localStorage.setItem(key, JSON.stringify(ids));
    } catch {}
  };

  return { read, write };
}

const storage = createStorageSync(FAVORITES_STORAGE_KEY);

/* ---------------------------------- store ---------------------------------- */

export const favoritesStore = createStore<FavoritesState>((set, get) => {
  const persist = (ids: number[]) => {
    const normalized = normalizeIds(ids);
    set({ favoritePetIds: normalized });
    storage.write(normalized);
    return normalized;
  };

  return {
    favoritePetIds: [],

    setFavoritePetIds: (ids) => {
      persist(ids);
    },

    toggleFavoritePet: (petId) => {
      const current = get().favoritePetIds;

      const next = current.includes(petId)
        ? current.filter((id) => id !== petId)
        : [...current, petId];

      const updated = persist(next);
      return updated.includes(petId);
    },
  };
});

/* --------------------------- cross-tab synchronization --------------------------- */

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === FAVORITES_STORAGE_KEY) {
      favoritesStore.setState({ favoritePetIds: storage.read() });
    }
  });
}

/* ---------------------------------- hooks/api ---------------------------------- */

export const hydrateFavoritePetIds = () => {
  if (hasHydratedFavorites) return;
  hasHydratedFavorites = true;
  favoritesStore.setState({ favoritePetIds: storage.read() });
};

export const useFavoritePetIds = () => {
  useEffect(() => {
    hydrateFavoritePetIds();
  }, []);
  return useStore(favoritesStore, (s) => s.favoritePetIds);
};

export const readFavoritePetIds = () =>
  favoritesStore.getState().favoritePetIds;

export const writeFavoritePetIds = (ids: number[]) =>
  favoritesStore.getState().setFavoritePetIds(ids);

export const isFavoritePet = (petId: number) =>
  favoritesStore.getState().favoritePetIds.includes(petId);

export const toggleFavoritePet = (petId: number) =>
  favoritesStore.getState().toggleFavoritePet(petId);

export const subscribeFavoritesUpdate = (listener: () => void) =>
  favoritesStore.subscribe((state, prev) => {
    if (state.favoritePetIds !== prev.favoritePetIds) listener();
  });
