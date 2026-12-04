"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PlusIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 3V13M3 8H13"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const RemoveBadgeIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="currentColor" />
    <path
      d="M5.2 5.2L10.8 10.8M10.8 5.2L5.2 10.8"
      stroke="white"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const initialPhotos = Array.from({ length: 12 }, (_, i) => ({
  id: `default-${i + 1}`,
  src: `/assets/images/webp/photo${i + 1}.webp`,
  isBlob: false,
}));

export default function RecentPhotos() {
  const [photos, setPhotos] = useState(initialPhotos);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const photosRef = useRef(photos);
  const shouldScroll = useRef(false);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  // page chhodte waqt upload ki hui photos ke temporary links saaf karo
  useEffect(
    () => () => {
      photosRef.current.forEach((p) => {
        if (p.isBlob) URL.revokeObjectURL(p.src);
      });
    },
    [],
  );

  // nayi photo add hone par list neeche scroll ho
  useEffect(() => {
    if (shouldScroll.current && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
      shouldScroll.current = false;
    }
  }, [photos]);

  const openPicker = () => inputRef.current?.click();

  const handleFiles = (e) => {
    const files = Array.from(e.target.files ?? []).filter((f) =>
      f.type.startsWith("image/"),
    );

    if (!files.length) return;

    const added = files.map((file) => ({
      id: `upload-${crypto.randomUUID()}`,
      src: URL.createObjectURL(file),
      name: file.name,
      isBlob: true,
    }));

    shouldScroll.current = true;
    setPhotos((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const removePhoto = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target?.isBlob) URL.revokeObjectURL(target.src);
      return prev.filter((p) => p.id !== id);
    });
  };

  return (
    <div className="card bg-white p-3.75!">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
          Recent Photos
        </h2>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFiles}
        />

        <button
          type="button"
          onClick={openPicker}
          className="focus-ring flex h-9.5 cursor-pointer items-center gap-1.5 rounded-full border border-dark-green px-4 text-[14px] font-medium text-dark-green transition-colors duration-300 hover:bg-dark-green hover:text-white"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          Upload
        </button>
      </div>

      {photos.length === 0 ? (
        <p className="mt-4 rounded-10 bg-custom-gray py-10 text-center text-[14px] text-dark-gray">
          No photos yet. Click Upload to add some.
        </p>
      ) : (
        <div className="@container mt-4">
          <ul
            ref={scrollRef}
            className="grid max-h-[calc(71.54cqw-1px)] grid-cols-4 content-start gap-2 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {photos.map((photo, i) => (
              <li
                key={photo.id}
                className="group relative aspect-65/62 overflow-hidden rounded-5"
              >
                <Image
                  src={photo.src}
                  alt={photo.name ?? `Collection site photo ${i + 1}`}
                  fill
                  sizes="(min-width: 1280px) 70px, 22vw"
                  className="object-cover"
                  unoptimized={photo.isBlob}
                />

                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  aria-label="Remove photo"
                  className="focus-ring absolute right-1 top-1 cursor-pointer text-status-red opacity-0 transition hover:scale-110 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                >
                  <RemoveBadgeIcon className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}