"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

type HeroImage = {
  src: string;
  alt: string;
};

type HeroSlideshowProps = {
  images: HeroImage[];
  duration?: number;
};

export function HeroSlideshow({ images, duration = 5000 }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, duration);

    return () => clearTimeout(timer);
  }, [currentIndex, images.length, duration]);

  return (
    <>
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          className={`object-cover z-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          priority={index === 0}
        />
      ))}
    </>
  );
}
