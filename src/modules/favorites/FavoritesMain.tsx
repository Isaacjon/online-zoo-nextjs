"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Pet } from "@/lib/api/types";
import {
  toggleFavoritePet,
  useFavoritePetIds,
} from "@/lib/favorites";
import { getPetSlug } from "@/lib/pet-slug";
import "./favorites.css";

type FavoritesMainProps = {
  pets: Pet[];
  hasError: boolean;
};

export function FavoritesMain({ pets, hasError }: FavoritesMainProps) {
  const favoriteIds = useFavoritePetIds();

  const favoritePets = useMemo(() => {
    const index = new Map(pets.map((pet) => [pet.id, pet]));
    return favoriteIds
      .map((id) => index.get(id))
      .filter((pet): pet is Pet => Boolean(pet));
  }, [pets, favoriteIds]);

  return (
    <main className="favorites">
      <section className="favorites__container">
        <h2 className="favorites__title">Your Favorite Animals</h2>
        <p className="favorites__subtitle body">
          Save animals you want to revisit quickly from the landing and zoo pages.
        </p>

        {hasError ? (
          <p className="favorites__state">Could not load pets. Please refresh the page.</p>
        ) : null}

        {!hasError && favoritePets.length === 0 ? (
          <div className="favorites__empty">
            <p className="favorites__state">
              You have no favorites yet. Save some animals to build your watchlist.
            </p>
            <Link href="/animal" className="btn_orange-ghost favorites__link">
              <span>Browse Animals</span>
              <img
                src="/assets/icons/union.svg"
                alt=""
                width={24}
                height={22}
                className="btn__icon"
              />
            </Link>
          </div>
        ) : null}

        {favoritePets.length > 0 ? (
          <div className="favorites__grid">
            {favoritePets.map((pet) => {
              const slug = getPetSlug(pet.id);
              const href = `/animal?animal=${slug}&commonName=${encodeURIComponent(pet.commonName)}`;
              return (
                <article key={pet.id} className="favorites-card">
                  <img
                    className="favorites-card__image"
                    src={`/assets/images/pets/${slug}.jpg`}
                    alt={pet.commonName}
                    loading="lazy"
                  />
                  <div className="favorites-card__body">
                    <h3 className="favorites-card__title">{pet.commonName}</h3>
                    <p className="favorites-card__text">{pet.description}</p>
                    <div className="favorites-card__actions">
                      <Link href={href} className="btn_orange-ghost favorites-card__action">
                        <span>View Live Cam</span>
                        <img
                          src="/assets/icons/union.svg"
                          alt=""
                          width={24}
                          height={22}
                          className="btn__icon"
                        />
                      </Link>
                      <button
                        type="button"
                        className="favorites-card__remove"
                        onClick={() => toggleFavoritePet(pet.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </section>
    </main>
  );
}
