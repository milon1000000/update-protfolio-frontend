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
      className={`w-full h-full object-cover object-top transition-all duration-500 ${
        zoomOnHover ? "group-hover:scale-105" : ""
      }`}
    />
  );

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        {linkTo ? (
          <Link to={linkTo} className="block w-full h-full">
            {imageElement}
          </Link>
        ) : (
          imageElement
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>

        {hasMultiple && (
          <>
            {/* Slide Counter */}
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-xs text-white text-[11px] font-semibold tracking-wide pointer-events-none">
              {safeIndex + 1} / {gallery.length}
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-gray-800 hover:text-blue-600 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <FiChevronLeft className="text-lg" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-gray-800 hover:text-blue-600 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <FiChevronRight className="text-lg" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/55 backdrop-blur-xs">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleSelect(e, idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? "w-5 bg-white"
                      : "w-2 bg-white/55 hover:bg-white/85"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Optional Thumbnail Strip for Project Details Page */}
      {showThumbnails && hasMultiple && (
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 bg-slate-50 border-t border-gray-200 overflow-x-auto">
          {gallery.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={(e) => handleSelect(e, idx)}
              aria-label={`Select screenshot ${idx + 1}`}
              className={`relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                idx === safeIndex
                  ? "border-blue-600 ring-2 ring-blue-600/25"
                  : "border-gray-200 opacity-70 hover:opacity-100 hover:border-gray-300"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectImageCarousel;
