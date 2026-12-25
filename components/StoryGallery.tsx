"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";
import type { StoryImage } from "@/lib/case-study";

// One image fills the width, but never past its own size, so small files stay
// sharp. Two sit side by side as an even pair.
export default function StoryGallery({ images }: { images: StoryImage[] }) {
  const [open, setOpen] = useState<StoryImage | null>(null);
  const onClose = useCallback(() => setOpen(null), []);
  const sizes =
    images.length === 1 ? "100vw" : "(max-width: 768px) 100vw, 50vw";

  const small = images.length === 1 && images[0].width < 1200;

  return (
    <div className={`story-gallery${small ? " story-gallery--small" : ""}`}>
      {images.map((image) => (
        <button
          key={image.src}
          type="button"
          className="story-gallery-item"
          style={images.length === 1 ? { maxWidth: image.width } : undefined}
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
