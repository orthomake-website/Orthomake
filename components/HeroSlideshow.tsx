
"use client";

import { useState, useEffect } from "react";

const images = [
  {
    src: "/images/clinical-fitting.jpg",
    alt: "Clinical prosthetic fitting",
  },
  {
    src: "/images/TT%20Prostheses.jpg",
    alt: "Transtibial prostheses",
  },
  {
    src: "/images/Adjusting%20alignment.jpg",
    alt: "Prosthetic alignment adjustment",
  },
  {
    src: "/images/bilateral-prostheses.jpg",
    alt: "Bilateral transtibial prostheses",
  },
  {
    src: "/images/prosthetic-walking.jpg",
    alt: "Prosthetic gait training in parallel bars",
  },
  {
    src: "/images/T-Leg.jpg",
    alt: "Innovative temporary prosthetic leg",
  },
  {
    src: "/images/bicycle.jpg",
    alt: "Cycling with a prosthesis",
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused || hovered || focused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [paused, hovered, focused, current]);

  return (
    <div
      className="w-full"
      role="region"
      aria-label="Prosthetic care photo slideshow"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F4F6F8]">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={index !== current}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Show image ${index + 1}`}
            aria-pressed={index === current}
            className={`flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-brand`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                index === current
                  ? "bg-brand"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="ml-2 text-xs font-medium text-muted hover:text-brand"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
