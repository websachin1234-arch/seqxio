
"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";

export default function MapCard() {
  const mapBox = useRef(null);

  useEffect(() => {
    let map;
    let cancelled = false;

    async function initializeMap() {
      try {
        const mod = await import("maplibre-gl");

        if (cancelled || !mapBox.current) return;

        const maplibregl = mod.default || mod;

        map = new maplibregl.Map({
          container: mapBox.current,

          style: {
            version: 8,
            sources: {
              osm: {
                type: "raster",
                tiles: [
                  "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
                ],
                tileSize: 256,
                attribution: "© OpenStreetMap contributors",
              },
            },
            layers: [
              {
                id: "osm-layer",
                type: "raster",
                source: "osm",
              },
            ],
          },

          center: [-74.03, 40.735],
          zoom: 11,
        });

        map.addControl(
          new maplibregl.NavigationControl(),
          "top-right"
        );

        map.on("load", () => {
          if (cancelled) return;

          map.resize();

          const points = [
            {
              lng: -74.06,
              lat: 40.75,
              count: 2,
              color: "#0F4D33",
              size: 36,
            },
            {
              lng: -74.0,
              lat: 40.72,
              count: 6,
              color: "#FB923C",
              size: 38,
            },
            {
              lng: -73.96,
              lat: 40.76,
              count: 12,
              color: "#EF4444",
              size: 52,
            },
          ];

          points.forEach((point) => {
            const el = document.createElement("div");

            el.textContent = point.count;
            el.style.width = `${point.size}px`;
            el.style.height = `${point.size}px`;
            el.style.borderRadius = "50%";
            el.style.background = point.color;
            el.style.color = "#fff";
            el.style.display = "flex";
            el.style.alignItems = "center";
            el.style.justifyContent = "center";
            el.style.fontSize = "14px";
            el.style.fontWeight = "600";
            el.style.border = "2px solid white";
            el.style.cursor = "pointer";

            new maplibregl.Marker({ element: el })
              .setLngLat([point.lng, point.lat])
              .addTo(map);
          });
        });

      } catch (error) {
        console.error("Map initialization failed:", error);
      }
    }

    initializeMap();

    return () => {
      cancelled = true;

      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);

  return (
    <div className="flex min-w-0 w-full flex-col rounded-20 bg-white p-4 sm:p-5">

      <h2 className="text-[18px] font-medium leading-[1.2] sm:text-[19px]">
        Interactive Map
      </h2>

      <div className="relative mt-4 h-75 w-full min-w-0 overflow-hidden rounded-15">
        <div
          ref={mapBox}
          className="absolute inset-0 h-full w-full"
        />
      </div>

    </div>
  );
}
