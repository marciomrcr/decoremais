"use client";

import { temas } from "@/data/content.json";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Galeria() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === temas.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto h-64 md:h-80 lg:h-96 overflow-hidden rounded-lg shadow-lg">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-center font-bold mb-6">
        Galeria de imagens
      </h2>
      <div
        className="flex transition-transform duration-1000 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {temas.map((image, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative">
            <Image
              src={image}
              alt={`Galeria ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1024px"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
