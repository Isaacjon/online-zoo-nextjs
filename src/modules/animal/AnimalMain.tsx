"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ImgHTMLAttributes } from "react";
import { getCameras, getPetById } from "@/lib/api/api";
import type { Camera, PetDetail } from "@/lib/api/types";
import {
  ASSETS_BASE,
  ERROR_MESSAGE,
  STREAM_URL,
  buildAnimalPageUrl,
  factsListClass,
  formatStreamTitle,
  getAdditionalCamPaths,
  getInstantStreamTitle,
  getMainCamPath,
  getMapIcon,
  getPetImagePath,
  parseUrlSpecies,
  petPageTitle,
  type MapModalTarget,
} from "./helpers";
import { getPetSlug } from "@/lib/pet-slug";
import { GiveDonateButton } from "@/components/donate/DonateTriggerButtons";
import {
  toggleFavoritePet,
  useFavoritePetIds,
} from "@/lib/favorites";
import { AnimalMapModal } from "./AnimalMapModal";
import "./animal.css";

function SectionPetLoader({ label }: { label: string }) {
  return (
    <div className="animal-section-loading" aria-busy="true" aria-live="polite">
      <div className="zoos-loader">
        <div className="zoos-loader__spinner" />
        <p className="zoos-loader__text">{label}</p>
      </div>
    </div>
  );
}

function CamThumb({
  src,
  fallback,
  alt,
  ...imgProps
}: { src: string; fallback: string; alt: string } & Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "onError"
>) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      {...imgProps}
      src={current}
      alt={alt}
      onError={() => setCurrent((c) => (c === fallback ? c : fallback))}
    />
  );
}

export function AnimalMain() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cameras, setCameras] = useState<Camera[] | null>(null);
  const [camerasFailed, setCamerasFailed] = useState(false);
  const [petDetail, setPetDetail] = useState<PetDetail | null>(null);
  const [petLoading, setPetLoading] = useState(false);
  const [mapModal, setMapModal] = useState<MapModalTarget | null>(null);
  const [navCollapsed, setNavCollapsed] = useState(true);
  const navListRef = useRef<HTMLUListElement>(null);
  const navFooterRef = useRef<HTMLDivElement>(null);
  const navScrollBtnRef = useRef<HTMLButtonElement>(null);
  const streamCamsRef = useRef<HTMLDivElement>(null);
  const favoritePetIds = useFavoritePetIds();

  const { slug, petId } = useMemo(() => {
    if (!cameras?.length) return { slug: "panda", petId: 0 };
    return parseUrlSpecies(cameras, searchParams);
  }, [cameras, searchParams]);

  const cameraRow = useMemo(
    () => cameras?.find((c) => c.petId === petId) ?? cameras?.[0],
    [cameras, petId]
  );

  useEffect(() => {
    let cancelled = false;
    void getCameras()
      .then((res) => {
        if (!cancelled) {
          const data = res.data ?? [];
          setCameras(data);
          if (!data.length) setCamerasFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCameras([]);
          setCamerasFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!cameras?.length) return;
    const { slug: s, needsDefaultSlug } = parseUrlSpecies(cameras, searchParams);
    if (needsDefaultSlug) {
      router.replace(buildAnimalPageUrl(s));
    }
  }, [cameras, searchParams, router]);

  useEffect(() => {
    if (!cameras?.length || !petId) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setPetLoading(true);
    });
    void getPetById(petId)
      .then((res) => {
        if (!cancelled) setPetDetail(res.data);
      })
      .catch(() => {
        if (!cancelled) setPetDetail(null);
      })
      .finally(() => {
        if (!cancelled) setPetLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [cameras, petId, searchParams]);

  useEffect(() => {
    document.title = petPageTitle(petDetail);
  }, [petDetail]);

  useEffect(() => {
    const list = navListRef.current;
    const foot = navFooterRef.current;
    const scrollBtn = navScrollBtnRef.current;
    if (!list || !foot) return;

    function updateArrowVisibility(): void {
      const el = navListRef.current;
      const footer = navFooterRef.current;
      if (!el || !footer) return;
      const hasOverflow = el.scrollHeight > el.clientHeight;
      footer.classList.toggle("nav-panel__footer--hidden", !hasOverflow);
    }

    function onScrollNav(): void {
      const el = navListRef.current;
      if (!el) return;
      const itemHeight = (el.querySelector(".nav-panel__link") as HTMLElement)?.offsetHeight ?? 172;
      el.scrollBy({ top: itemHeight, behavior: "smooth" });
    }

    scrollBtn?.addEventListener("click", onScrollNav);
    list.addEventListener("scroll", updateArrowVisibility);
    window.addEventListener("resize", updateArrowVisibility);
    updateArrowVisibility();
    return () => {
      list.removeEventListener("scroll", updateArrowVisibility);
      window.removeEventListener("resize", updateArrowVisibility);
      scrollBtn?.removeEventListener("click", onScrollNav);
    };
  }, [cameras]);

  const streamTitle = petDetail
    ? formatStreamTitle(petDetail.commonName)
    : getInstantStreamTitle(searchParams);

  const mainCamSrc = getMainCamPath(slug);
  const petFallback = getPetImagePath(slug);
  const additionalPaths = getAdditionalCamPaths(slug);

  const pageBooting = cameras === null && !camerasFailed;
  const showZoos = cameras && cameras.length > 0 && !camerasFailed;
  const favorite = petId ? favoritePetIds.includes(petId) : false;

  function scrollCams(dir: -1 | 1) {
    const cams = streamCamsRef.current;
    if (!cams) return;
    const firstItem = cams.querySelector(".stream__cams-item");
    if (!firstItem) return;
    const itemWidth = (firstItem as HTMLElement).offsetWidth + 20;
    cams.scrollBy({ left: dir * itemWidth, behavior: "smooth" });
  }

  return (
    <>
      <div className={`sticky-aside${camerasFailed || (cameras && cameras.length === 0) ? " sticky-aside--hidden" : ""}`}>
        <aside
          className={`nav-panel${navCollapsed ? " nav-panel--collapsed" : ""}`}
          id="nav-panel"
          aria-label="Animal navigation"
        >
          <div className="nav-panel__header">
            <span className="nav-panel__badge">
              Live
              <img
                src="/assets/icons/zoos/live-cam.svg"
                alt="Live Camera"
                className="stream-cam-icon"
                width={20}
                height={20}
              />
            </span>
            <button
              type="button"
              className="nav-panel__toggle"
              aria-label="Toggle navigation"
              onClick={() => setNavCollapsed((c) => !c)}
            >
              <img src="/assets/icons/zoos/double-arrow-right.svg" alt="Double Arrow" />
            </button>
          </div>
          <ul className="nav-panel__list" id="nav-panel-list" ref={navListRef}>
            {cameras?.map((cam) => {
              const s = getPetSlug(cam.petId);
              const icon = getMapIcon(s);
              const active = cam.petId === petId;
              return (
                <li
                  key={cam.petId}
                  className={`nav-panel__entry${active ? " nav-panel__entry--active" : ""}`}
                >
                  <Link href={buildAnimalPageUrl(s)} className="nav-panel__link" data-pet-id={cam.petId}>
                    <span className="nav-panel__icon">
                      <img src={icon} alt="" width={80} height={60} />
                    </span>
                    <span className="nav-panel__label">{cam.text}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="nav-panel__footer" ref={navFooterRef}>
            <button
              ref={navScrollBtnRef}
              type="button"
              className="nav-panel__scroll"
              aria-label="Scroll down"
            >
              <img src="/assets/icons/zoos/arrow-bottom.svg" alt="Arrow Down" />
            </button>
          </div>
        </aside>
      </div>

      <main className="main">
        {pageBooting ? (
          <section
            className="stream stream--booting"
            aria-busy="true"
            aria-live="polite"
            aria-label="Loading zoo page"
          >
            <div className="stream__container">
              <h2 className="stream__title zoos-loader__title">{getInstantStreamTitle(searchParams)}</h2>
              <div className="zoos-loader-container">
                <div className="zoos-loader">
                  <div className="zoos-loader__spinner" />
                  <p className="zoos-loader__text">Loading cameras…</p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {camerasFailed || (cameras && cameras.length === 0) ? (
          <section className="stream">
            <div className="stream__container">
              <h2 className="stream__title zoos-loader__title">{getInstantStreamTitle(searchParams)}</h2>
              <div className="zoos-error">
                <p className="zoos-error__text">{ERROR_MESSAGE}</p>
              </div>
            </div>
          </section>
        ) : null}

        {showZoos ? (
          <>
            <section className="stream" aria-hidden={false}>
              <div className="stream__container">
                <div className="stream__header">
                  <h2 className="stream__title" id="stream-title">
                    {streamTitle}
                  </h2>
                  <GiveDonateButton className="btn_orange stream__btn">
                    <span>Donate Now</span>
                    <img src="/assets/icons/union.svg" alt="" width={25} height={22} />
                  </GiveDonateButton>
                </div>
                <div className="stream__content">
                  <div className="stream__image">
                    <a
                      href={STREAM_URL}
                      className="stream__image-link"
                      id="stream-main-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${petDetail?.commonName ?? slug} live on YouTube`}
                    />
                    <CamThumb
                      key={slug}
                      id="stream-main-img"
                      src={mainCamSrc}
                      fallback={petFallback}
                      alt={`${petDetail?.commonName ?? slug} live cam`}
                    />
                    <a
                      href={STREAM_URL}
                      className="stream__play-btn"
                      id="stream-play-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Play video"
                    />
                  </div>
                  <GiveDonateButton className="btn_orange stream__btn-2">
                    <span>Donate Now</span>
                    <img src="/assets/icons/union.svg" alt="" width={25} height={22} />
                  </GiveDonateButton>
                  <h3 className="stream__subtitle">More live views</h3>
                  <div className="stream__carousel">
                    <button
                      type="button"
                      className="stream__nav stream__nav--prev"
                      aria-label="Previous cameras"
                      onClick={() => scrollCams(-1)}
                    >
                      <img src="/assets/icons/zoos/arrow-left.svg" alt="Previous" />
                    </button>
                    <div className="stream__cams" id="stream-cams" ref={streamCamsRef}>
                      {additionalPaths.map((imgPath, i) => (
                        <a
                          key={imgPath}
                          href={STREAM_URL}
                          className="stream__cams-item"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cam={i}
                        >
                          <div className="stream__cams-header">
                            <span>Cam {i + 1}</span>
                            <img
                              src={`${ASSETS_BASE}/icons/zoos/live-cam.svg`}
                              alt="Camera"
                              className="stream-cam-icon"
                              width={20}
                              height={20}
                            />
                          </div>
                          <CamThumb
                            src={imgPath}
                            fallback={petFallback}
                            alt={`${petDetail?.commonName ?? slug} camera ${i + 1}`}
                          />
                          <span className="stream__play-btn" />
                        </a>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="stream__nav stream__nav--next"
                      aria-label="Next cameras"
                      onClick={() => scrollCams(1)}
                    >
                      <img src="/assets/icons/zoos/arrow-right.svg" alt="Next" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="stream__btn-wrap">
                <GiveDonateButton className="btn_orange stream__btn-3">
                  <span>Donate Now</span>
                  <img src="/assets/icons/union.svg" alt="" width={25} height={22} />
                </GiveDonateButton>
              </div>
              {petLoading ? (
                <SectionPetLoader label="Loading live stream section…" />
              ) : null}
            </section>

            <section className="support" aria-hidden={false}>
              <div className="support__container">
                <div className="support__content">
                  <div className="support__title-row">
                    <h4 className="support__title" id="support-title">
                      {petDetail ? `Support ${petDetail.commonName}!` : "Support"}
                    </h4>
                    {petId ? (
                      <button
                        type="button"
                        className={`support__favorite${favorite ? " support__favorite--active" : ""}`}
                        aria-label={
                          favorite
                            ? `Remove ${petDetail?.commonName ?? "animal"} from favorites`
                            : `Add ${petDetail?.commonName ?? "animal"} to favorites`
                        }
                        aria-pressed={favorite}
                        onClick={() => toggleFavoritePet(petId)}
                      >
                        {favorite ? "Saved in favorites" : "Save to favorites"}
                      </button>
                    ) : null}
                  </div>
                  <p className="support__text support__text-wrap" id="support-text">
                    {petDetail?.description ?? cameraRow?.text ?? ""}
                  </p>
                </div>
                <div className="support__action">
                  <h5 className="support__label">Quick Donate</h5>
                  <GiveDonateButton className="support__btn">
                    <span className="support__btn-text">$ Donation Amount</span>
                    <span className="support__btn-icon">
                      <img src="/assets/icons/union.svg" alt="" width={25} height={22} />
                    </span>
                  </GiveDonateButton>
                </div>
              </div>
              {petLoading ? (
                <SectionPetLoader label="Loading support section…" />
              ) : null}
            </section>

            <section className="facts" aria-hidden={false}>
              <div
                className={`facts__container${petLoading && !petDetail ? " facts__container--pending" : ""}`}
              >
                {petDetail ? (
                  <>
                    <div className="facts__header">
                      <h4 className="facts__title">Did you know?</h4>
                      <h5 className="facts__subtitle" id="facts-subtitle">
                        {petDetail.description}
                      </h5>
                    </div>
                    <div className="facts__content">
                      <ul className={`facts__list ${factsListClass(slug)}`} id="facts-list">
                        {(
                          [
                            ["Common name:", petDetail.commonName],
                            ["Scientific name:", petDetail.scientificName],
                            ["Type:", petDetail.type],
                            ["Size:", petDetail.size],
                            ["Diet:", petDetail.diet],
                            ["Habitat:", petDetail.habitat],
                            ["Range:", petDetail.range],
                          ] as const
                        ).map(([label, value]) => (
                          <li key={label} className="facts__row">
                            <span>{label}</span>
                            {value}
                          </li>
                        ))}
                        <li className="facts__action">
                          <button
                            type="button"
                            className="btn_orange-ghost view-map-btn"
                            onClick={() => {
                              const lat = parseFloat(petDetail.latitude);
                              const lng = parseFloat(petDetail.longitude);
                              if (Number.isFinite(lat) && Number.isFinite(lng)) {
                                setMapModal({ lat, lng, petName: petDetail.commonName });
                              }
                            }}
                          >
                            <span>View Map</span>
                            <img
                              src={`${ASSETS_BASE}/icons/union.svg`}
                              alt=""
                              width={24}
                              height={22}
                              className="btn__icon"
                            />
                          </button>
                        </li>
                      </ul>
                      <div className="facts__image">
                        <img src={getPetImagePath(slug)} alt={petDetail.commonName} id="facts-image" />
                      </div>
                    </div>
                    <p className="facts__descr" id="facts-descr">
                      {petDetail.detailedDescription}
                    </p>
                  </>
                ) : petLoading ? null : (
                  <div className="zoos-error">
                    <p className="zoos-error__text">{ERROR_MESSAGE}</p>
                  </div>
                )}
              </div>
              {petLoading ? (
                <SectionPetLoader label="Loading Did you know section…" />
              ) : null}
            </section>
          </>
        ) : null}
      </main>

      <AnimalMapModal
        open={mapModal !== null}
        onClose={() => setMapModal(null)}
        lat={mapModal?.lat ?? 0}
        lng={mapModal?.lng ?? 0}
        petName={mapModal?.petName ?? ""}
      />
    </>
  );
}
