
"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";

export default function MapCard() {
  const mapBox = useRef(null);

  useEffect(() => {
    let map = null;
    let resizeObserver = null;
    let cancelled = false;

    async function initializeMap() {
      try {
        const mod = await import("maplibre-gl");

        if (cancelled || !mapBox.current) return;

        const maplibregl = mod.default || mod;

        const isTouch = window.matchMedia(
          "(pointer: coarse)"
        ).matches;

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
                id: "osm",
                type: "raster",
                source: "osm",
              },
            ],
          },
          center: [-74.03, 40.735],
          zoom: 11,
          cooperativeGestures: isTouch,
        });

        resizeObserver = new ResizeObserver(() => {
          if (map && !cancelled) {
            map.resize();
          }
        });

        resizeObserver.observe(mapBox.current);

        map.on("load", () => {
          if (!cancelled) {
            map.resize();
          }
        });

        const points = [
          {
            lng: -74.06,
            lat: 40.75,
            count: 2,
            color: "rgba(15,77,51,0.75)",
            size: 36,
          },
          {
            lng: -74.0,
            lat: 40.72,
            count: 6,
            color: "rgba(251,146,60,0.75)",
            size: 38,
          },
          {
            lng: -73.96,
            lat: 40.76,
            count: 12,
            color: "rgba(239,68,68,0.75)",
            size: 52,
          },
        ];

        points.forEach((point) => {
          const el = document.createElement("div");

          el.textContent = String(point.count);
          el.style.width = point.size + "px";
          el.style.height = point.size + "px";
          el.style.borderRadius = "9999px";
          el.style.background = point.color;
          el.style.color = "#ffffff";
          el.style.display = "flex";
          el.style.alignItems = "center";
          el.style.justifyContent = "center";
          el.style.fontSize = "14px";
          el.style.fontWeight = "600";

          new maplibregl.Marker({ element: el })
            .setLngLat([point.lng, point.lat])
            .addTo(map);
        });
      } catch (error) {
        console.error("Map initialization failed:", error);
      }
    }

    initializeMap();

    return () => {
      cancelled = true;

      resizeObserver?.disconnect();

      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);

  return (
    <div className="flex min-w-0 w-full min-h-61 flex-col rounded-20 bg-white p-4 sm:p-4.5">

      <h2 className="text-[18px] font-medium leading-[1.2] sm:text-[19px]">
        Interactive Map
      </h2>

      <div className="relative mt-4 min-h-45 min-w-0 flex-1 overflow-hidden rounded-15">
        <div
          ref={mapBox}
          className="absolute inset-0 h-full w-full"
        />
      </div>

    </div>
  );
}
