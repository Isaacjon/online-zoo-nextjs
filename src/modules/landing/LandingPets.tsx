"use client";

import Link from "next/link";
import type { Pet } from "@/lib/api/types";
import {
  toggleFavoritePet,
  useFavoritePetIds,
} from "@/lib/favorites";
import { getPetSlug } from "@/lib/pet-slug";
import type { LandingPetsInitial } from "./landingServerTypes";
import { useInfiniteLoopScroll } from "./hooks/useInfiniteLoopScroll";

const ERROR_MESSAGE = "Something went wrong. Please, refresh the page";

function PetCard({ pet }: { pet: Pet }) {
  const slug = getPetSlug(pet.id);
  const imageSrc = `/assets/images/pets/${slug}.jpg`;
  const commonName = encodeURIComponent(pet.commonName);
  const href = `/animal?animal=${slug}&commonName=${commonName}`;
  const favoritePetIds = useFavoritePetIds();
  const favorite = favoritePetIds.includes(pet.id);

  return (
    <article className="animal-card" data-animal={slug}>
      <Link
        href={href}
        className="animal-card__overlay"
        aria-label={`View ${pet.commonName}`}
      />
      <figure className="animal-card__media">
        <img src={imageSrc} alt={pet.commonName} loading="lazy" />
        <span className="animal-card__badge">{pet.name}</span>
        <button
          type="button"
          className={`animal-card__favorite${favorite ? " animal-card__favorite--active" : ""}`}
          aria-label={
            favorite
              ? `Remove ${pet.commonName} from favorites`
              : `Add ${pet.commonName} to favorites`
          }
          aria-pressed={favorite}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            toggleFavoritePet(pet.id);
          }}
        >
          {favorite ? "Saved" : "Save"}
        </button>
      </figure>
      <div className="animal-card__info">
        <h3 className="animal-card__title">{pet.commonName}</h3>
        <p className="animal-card__desc">{pet.description}</p>
        <Link href={href} className="btn_orange-ghost animal-card__cta">
          <span>VIEW LIVE CAM</span>
          <img
            src="/assets/icons/union.svg"
            alt=""
            width={24}
            height={22}
            className="btn__icon"
          />
        </Link>
      </div>
    </article>
  );
}

export type LandingPetsProps = {
  initial: LandingPetsInitial;
};

export function LandingPets({ initial }: LandingPetsProps) {
  const pets: Pet[] | null = initial.status === "ok" ? initial.pets : null;
  const hasPets = initial.status === "ok" && !!pets?.length;
  const { scrollRef, prevRef, nextRef } = useInfiniteLoopScroll(pets, hasPets);

  return (
    <section className="pets-in-zoo">
      <div className="pets-in-zoo__container">
        <div className="pets-in-zoo__content">
          <h2 className="pets-in-zoo__title">meet some our Pets</h2>
          <p className="pets-in-zoo__description body">
            Do you have a special place in your heart for animals? Who are your
            favorites? Perhaps you&apos;d like to donate to special ones or all
            our pets? We think it&apos;s important for you to choose how your
            donation is used.
          </p>
          <div className="pets-in-zoo__nav">
            <button
              ref={prevRef}
              type="button"
              className="btn_nav btn_nav--navy pets-in-zoo__nav-btn pets-in-zoo__nav-btn--prev"
              aria-label="Previous cards"
            >
              <img
                src="/assets/icons/union.svg"
                alt=""
                width={24}
                height={22}
              />
            </button>
            <button
              ref={nextRef}
              type="button"
              className="btn_nav btn_nav--navy pets-in-zoo__nav-btn pets-in-zoo__nav-btn--next"
              aria-label="Next cards"
            >
              <img
                src="/assets/icons/union.svg"
                alt=""
                width={24}
                height={22}
              />
            </button>
          </div>
        </div>
        <div className="pets-in-zoo__slider">
          {!hasPets && (
            <div className="slider-error">
              <p className="slider-error__text">{ERROR_MESSAGE}</p>
            </div>
          )}
          {hasPets && pets && (
            <div
              ref={scrollRef}
              className="pets-in-zoo__carousel"
              id="pets-carousel"
            >
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
              {pets.map((pet) => (
                <PetCard key={`dup-${pet.id}`} pet={pet} />
              ))}
            </div>
          )}
        </div>
        <Link
          href="/animal"
          className="pets-in-zoo__choose-link btn_navy-outlined"
        >
          <span>CHOOSE YOUR FAVOURITE</span>
          <img
            src="/assets/icons/union.svg"
            alt="arrow right"
            width={24}
            height={22}
            className="btn__icon"
          />
        </Link>
      </div>
    </section>
  );
}
