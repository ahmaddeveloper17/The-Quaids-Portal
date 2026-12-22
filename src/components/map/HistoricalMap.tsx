"use client";

import { Map as MapLibreMap, Marker, NavigationControl } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";

import { SourceLinks } from "@/components/home/SourceLinks";
import { HISTORICAL_PLACES } from "@/content/places";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const places = HISTORICAL_PLACES;

export function HistoricalMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [activeId, setActiveId] = useState<string>(places[0].id);
  const [ready, setReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const reducedMotion = useReducedMotion();
  const activePlace = places.find((place) => place.id === activeId) ?? places[0];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      const match = places.find((place) => hash === `place-${place.id}` || hash === place.id);

      if (match) {
        setActiveId(match.id);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current) {
      return;
    }

    const map = new MapLibreMap({
      container: mapContainerRef.current,
      style: {
        version: 8 as const,
        sources: {
          osm: {
            type: "raster" as const,
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors",
            maxzoom: 19,
          },
        },
        layers: [
          {
            id: "osm",
            type: "raster" as const,
            source: "osm",
            paint: {
              "raster-saturation": -0.42,
              "raster-contrast": 0.08,
              "raster-brightness-min": 0.12,
              "raster-brightness-max": 0.82,
            },
          },
        ],
      },
      center: [73, 26],
      zoom: 3.2,
      attributionControl: { compact: true },
    });

    mapRef.current = map;
    map.addControl(new NavigationControl({ showCompass: false }), "top-right");
    map.on("load", () => setReady(true));
    map.on("error", () => setMapError(true));

    for (const place of places) {
      const markerElement = document.createElement("button");
      markerElement.type = "button";
      markerElement.dataset.mapPin = "";
      markerElement.dataset.placeId = place.id;
      markerElement.setAttribute("aria-label", `${place.name} — ${place.kind}`);
      markerElement.className = "map-pin";
      const dot = document.createElement("span");
      dot.className = "map-pin-dot";
      markerElement.append(dot);
      markerElement.addEventListener("click", () => setActiveId(place.id));

      new Marker({ element: markerElement, anchor: "bottom" })
        .setLngLat([place.coordinates[0], place.coordinates[1]])
        .addTo(map);
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const container = mapContainerRef.current;

    if (!map) {
      return;
    }

    map.flyTo({
      center: [activePlace.coordinates[0], activePlace.coordinates[1]],
      zoom: 5.1,
      duration: reducedMotion ? 0 : 850,
      essential: true,
    });

    container?.querySelectorAll<HTMLElement>("[data-map-pin]").forEach((element) => {
      element.dataset.active = element.dataset.placeId === activePlace.id ? "true" : "false";
    });
  }, [activePlace, reducedMotion]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="relative min-h-[26rem] overflow-hidden border border-gold/20 bg-[#0a1f18] lg:min-h-[36rem]">
        <div ref={mapContainerRef} className="absolute inset-0" />
        {!ready ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-deep-green/75">
            <p className="text-kicker font-medium tracking-[0.18em] text-gold uppercase">
              Drawing the historical map
            </p>
          </div>
        ) : null}
        {mapError ? (
          <p className="absolute inset-x-4 bottom-4 z-10 border border-gold/20 bg-deep-green/90 px-4 py-3 text-xs leading-relaxed text-ivory/70">
            The base map needs an internet connection. All locations and notes remain available in
            the list beside the map.
          </p>
        ) : null}
      </div>

      <aside className="flex flex-col border border-gold/15 bg-[#0a1f18] p-6 md:p-8">
        <p className="text-kicker font-medium text-gold uppercase">{activePlace.kind}</p>
        <h2 className="mt-3 font-display text-3xl text-ivory">{activePlace.name}</h2>
        <p className="mt-1 text-xs tracking-[0.14em] text-ivory/60 uppercase">
          {activePlace.region} · {activePlace.period}
        </p>
        <p className="mt-5 text-sm leading-[1.85] text-ivory/75">{activePlace.summary}</p>
        <SourceLinks ids={activePlace.sourceIds} className="mt-6" />

        <div className="mt-8 border-t border-gold/15 pt-5">
          <p className="text-kicker font-medium text-ivory/60 uppercase">All locations</p>
          <ul className="mt-4 max-h-[16rem] space-y-1 overflow-y-auto pr-1">
            {places.map((place) => {
              const selected = place.id === activePlace.id;

              return (
                <li key={place.id} id={`place-${place.id}`}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(place.id)}
                    className={cn(
                      "flex w-full items-baseline justify-between gap-4 border-l-2 px-3 py-2 text-left text-sm transition-colors",
                      selected
                        ? "border-gold bg-gold/10 text-gold-light"
                        : "border-transparent text-ivory/70 hover:border-gold/40 hover:text-ivory",
                    )}
                  >
                    <span>{place.name}</span>
                    <span className="shrink-0 text-[0.625rem] tracking-[0.1em] text-ivory/45 uppercase">
                      {place.period}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}
