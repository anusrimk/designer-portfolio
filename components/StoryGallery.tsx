"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";
import type { StoryImage } from "@/lib/case-study";

// One image fills the width. With two, the first is twice as wide, so put the
// strongest and sharpest one first.
export default function StoryGallery({ images }: { images: StoryImage[] }) {
  const [open, setOpen] = useState<StoryImage | null>(null);
  const onClose = useCallback(() => setOpen(null), []);
  const sizes =
    images.length === 1 ? "100vw" : "(max-width: 768px) 100vw, 66vw";

  return (
    <div className="story-gallery">
      {images.map((image) => (
        <button
          key={image.src}
          type="button"
          className="story-gallery-item"
          onClick={() => setOpen(image)}
          aria-label={`View larger: ${image.alt}`}
          data-reveal
        >
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes={sizes}
          />
        </button>
      ))}
      {open && <Lightbox src={open.src} alt={open.alt} thumbSizes={sizes} onClose={onClose} />}
    </div>
  );
}
