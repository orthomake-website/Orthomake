
"use client";

import { useState, useEffect } from "react";

const images = [
  {
    src: "/images/clinical-fitting.jpg",
    alt: "Clinical prosthetic fitting",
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
    src: "/images/TF%20prosthetic-fitting.jpg",
    alt: "Transfemoral prosthetic fitting",
  },
  {
    src: "/images/T-Leg.jpg",
    alt: "Innovative temporary prosthetic leg",
  },
  {
    src: "/images/TT%20Prostheses.jpg",
    alt: "Transtibial prostheses",
  },
  {
    src: "/images/bicycle.jpg",
    alt: "Cycling with a prosthesis",
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="w-full">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F4F6F8]">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={index !== current}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 motion-reduce:transition-none ${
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
            className={`h-2.5 w-2.5 rounded-full ${
              index === current
                ? "bg-brand"
                : "bg-gray-300"
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="ml-2 text-xs text-muted"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

const images = [
  {
    src: "/images/clinical-fitting.jpg",
    alt: "Clinical prosthetic fitting",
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
    src: "/images/TF%20prosthetic-fitting.jpg",
    alt: "Transfemoral prosthetic fitting",
  },
  {
    src: "/images/T-Leg.jpg",
    alt: "Innovative temporary prosthetic leg",
  },
  {
    src: "/images/TT%20Prostheses.jpg",
    alt: "Transtibial prostheses",
  },
  {
    src: "/images/bicycle.jpg",
    alt: "Cycling with a prosthesis",
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="w-full">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={index !== current}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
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
            className={`h-2.5 w-2.5 rounded-full ${
              index === current
                ? "bg-brand"
                : "bg-gray-300"
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="ml-2 text-xs text-muted"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
