"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

const THUMB_SIZES = "(max-width: 768px) 50vw, 33vw";

export default function WorkImageGrid({ images }: { images: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const onClose = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className="work-detail-images">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            className="work-detail-image-btn"
            onClick={() => setOpen(src)}
            aria-label="View larger image"
          >
            <Image src={src} alt="" fill sizes={THUMB_SIZES} className="work-detail-image" />
          </button>
        ))}
      </div>

      {open && <Lightbox src={open} alt="" thumbSizes={THUMB_SIZES} onClose={onClose} />}
    </>
  );
}
