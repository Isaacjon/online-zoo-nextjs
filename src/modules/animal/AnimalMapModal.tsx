"use client";

import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  lat: number;
  lng: number;
  petName: string;
};

export function AnimalMapModal({ open, onClose, lat, lng, petName }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (!open) {
      document.body.classList.remove("map-modal-open");
      return;
    }
    document.body.classList.add("map-modal-open");
    return () => {
      document.body.classList.remove("map-modal-open");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      return;
    }

    let cancelled = false;
    void (async () => {
      const leaflet = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !containerRef.current) return;
      const L = leaflet.default;
      const map = L.map(containerRef.current).setView([lat, lng], 5);
      mapRef.current = map;
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(map);
      L.circleMarker([lat, lng], {
        radius: 12,
        fillColor: "#f58021",
        color: "#20113d",
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(map);
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [open, lat, lng]);

  if (!open) return null;

  return (
    <div className="map-modal is-open" id="map-modal" aria-hidden="false">
      <div className="map-modal__backdrop" onClick={onClose} role="presentation" />
      <div className="map-modal__panel" role="dialog" aria-modal="true" aria-labelledby="map-modal-title">
        <button type="button" className="map-modal__close" aria-label="Close map" onClick={onClose}>
          <img src="/assets/icons/close-hamburger.svg" alt="" width={30} height={30} />
        </button>
        <h2 className="map-modal__title" id="map-modal-title">
          {petName} on Map
        </h2>
        <div className="map-modal__map" id="map-modal-container" ref={containerRef} />
      </div>
    </div>
  );
}
