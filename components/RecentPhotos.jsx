
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PlusIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 3V13M3 8H13"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const RemoveBadgeIcon = ({ className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
  >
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

  // Clean uploaded temporary image URLs on unmount
  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) => {
        if (photo.isBlob) {
          URL.revokeObjectURL(photo.src);
        }
      });
    };
  }, []);

  // Scroll down when new photos are added
  useEffect(() => {
    if (shouldScroll.current && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });

      shouldScroll.current = false;
    }
  }, [photos]);

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleFiles = (e) => {
    const files = Array.from(e.target.files ?? []).filter((file) =>
      file.type.startsWith("image/")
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
      const target = prev.find((photo) => photo.id === id);

      if (target?.isBlob) {
        URL.revokeObjectURL(target.src);
      }

      return prev.filter((photo) => photo.id !== id);
    });
  };

  return (
    <div className="card min-w-0 w-full bg-white p-3.75!">

      {/* Header */}

      <div className="flex min-w-0 items-center justify-between gap-2">

        <h2 className="min-w-0 text-[18px] font-medium leading-100 sm:text-[19px]">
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
          className="focus-ring flex h-9.5 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-dark-green px-4 text-[14px] font-medium text-dark-green transition-colors duration-300 hover:bg-dark-green hover:text-white"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          Upload
        </button>

      </div>

      {/* Photos */}

      {photos.length === 0 ? (
        <p className="mt-4 rounded-10 bg-custom-gray py-10 text-center text-[14px] text-dark-gray">
          No photos yet. Click Upload to add some.
        </p>
      ) : (
        <div className="mt-4 min-w-0">

          <ul
            ref={scrollRef}
            className="grid max-h-80 min-w-0 grid-cols-4 content-start gap-2 overflow-x-hidden overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {photos.map((photo, i) => (
              <li
                key={photo.id}
                className="group relative aspect-65/62 min-w-0 overflow-hidden rounded-5"
              >
                <Image
                  src={photo.src}
                  alt={
                    photo.name ??
                    `Collection site photo ${i + 1}`
                  }
                  fill
                  sizes="(min-width: 1280px) 100px, 22vw"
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
