import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function ProjectImageCarousel({
  images,
  fallbackImage,
  title,
  linkTo,
  showThumbnails = false,
  zoomOnHover = false,
}) {
  const gallery =
    Array.isArray(images) && images.length > 0 ? images : [fallbackImage];
  const [currentIndex, setCurrentIndex] = useState(0);
  const safeIndex = currentIndex >= gallery.length ? 0 : currentIndex;
  const hasMultiple = gallery.length > 1;

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleSelect = (e, idx) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex(idx);
  };

  const imageElement = (
    <img
      src={gallery[safeIndex]}
      alt={`${title} screenshot ${safeIndex + 1}`}
      className={`w-full ${
        showThumbnails ? "max-h-[560px]" : "h-full"
      } object-contain object-center mx-auto transition-transform duration-500 ${
        zoomOnHover ? "group-hover:scale-[1.02]" : ""
      }`}
    />
  );

  return (
    <div>
      <div
        className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-[#141414] flex items-center justify-center ${
          showThumbnails ? "min-h-[240px] sm:min-h-[360px]" : "aspect-video"
        }`}
      >
        {linkTo ? (
          <Link
            to={linkTo}
            className="w-full h-full flex items-center justify-center"
          >
            {imageElement}
          </Link>
        ) : (
          imageElement
        )}

        {hasMultiple && (
          <>
            {/* Slide Counter */}
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-neutral-900/80 dark:bg-[#141414]/85 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold tracking-wide pointer-events-none">
              {safeIndex + 1} / {gallery.length}
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#141414] text-neutral-900 hover:text-white dark:bg-[#141414]/85 dark:hover:bg-white dark:text-white dark:hover:text-[#141414] border border-neutral-300 dark:border-white/15 backdrop-blur-md shadow-lg flex items-center justify-center transition cursor-pointer"
            >
              <FiChevronLeft className="text-lg" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#141414] text-neutral-900 hover:text-white dark:bg-[#141414]/85 dark:hover:bg-white dark:text-white dark:hover:text-[#141414] border border-neutral-300 dark:border-white/15 backdrop-blur-md shadow-lg flex items-center justify-center transition cursor-pointer"
            >
              <FiChevronRight className="text-lg" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-900/75 dark:bg-[#141414]/80 backdrop-blur-md border border-white/10">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleSelect(e, idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? "w-5 bg-[#e86a17]"
                      : "w-2 bg-white/55 hover:bg-white/90"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Optional Thumbnail Strip for Project Details Page */}
      {showThumbnails && hasMultiple && (
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 bg-neutral-50 dark:bg-[#151515] border-t border-neutral-200 dark:border-white/[0.08] overflow-x-auto">
          {gallery.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={(e) => handleSelect(e, idx)}
              aria-label={`Select screenshot ${idx + 1}`}
              className={`relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden border-2 bg-neutral-100 dark:bg-[#141414] shrink-0 transition cursor-pointer ${
                idx === safeIndex
                  ? "border-[#e86a17] ring-2 ring-[#e86a17]/25"
                  : "border-neutral-300 dark:border-white/10 opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-contain object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectImageCarousel;
