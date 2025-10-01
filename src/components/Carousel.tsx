"use client";
import { useState } from "react";
import Image from "next/image";

const images = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg"];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const nextSlide = () => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg">
      <Image
        src={images[index]}
        alt="carousel image"
        fill
        priority
        className="object-cover"
      />

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 -translate-y-1/2 bg-amber-600/50 text-white p-2 rounded-full hover:bg-amber-800/70 transition"
      >
        ◀
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 -translate-y-1/2 bg-amber-600/50 text-white p-2 rounded-full hover:bg-amber-800/70 transition"
      >
        ▶
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              index === i ? "bg-amber-500" : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
