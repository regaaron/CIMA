import { useState } from "react";
import type { ProductMedia } from "./Products";

interface ProductCarouselProps {
  media: ProductMedia[];
  name: string;
}

export const ProductCarousel = ({ media, name }: ProductCarouselProps) => {
  const [current, setCurrent] = useState(0);

  const hasMultipleImages = media.length > 1;

  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        next(); // Deslizar a la izquierda
      } else {
        previous(); // Deslizar a la derecha
      }
    }

    setTouchStart(null);
  };

  const previous = () => {
    setCurrent((prev) => (prev === 0 ? media.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev === media.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="group/carousel relative h-full w-full overflow-hidden bg-gray-100 touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {media[current].type === "image" ? (
        <img
          src={media[current].src}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          src={media[current].src}
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-contain bg-black"
        />
      )}

      {hasMultipleImages && (
        <>
          {/* Flecha anterior */}
          <button
            type="button"
            onClick={previous}
            aria-label="Imagen anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-800 opacity-0 shadow-md transition-all hover:bg-white group-hover/carousel:opacity-100 focus:opacity-100"
          >
            &#10094;
          </button>

          {/* Flecha siguiente */}
          <button
            type="button"
            onClick={next}
            aria-label="Imagen siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-800 opacity-0 shadow-md transition-all hover:bg-white group-hover/carousel:opacity-100 focus:opacity-100"
          >
            &#10095;
          </button>

          {/* Indicadores */}
          {/* <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {media.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Ver imagen ${index + 1}`}
                aria-current={current === index}
                className={`h-2 rounded-full transition-all ${
                  current === index
                    ? "w-6 bg-blue-600"
                    : "w-2 bg-white/80 hover:bg-white"
                }`}
              />
            ))}
          </div> */}

          {/* Contador */}
          <span className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
            {current + 1} / {media.length}
          </span>
        </>
      )}
    </div>
  );
};
