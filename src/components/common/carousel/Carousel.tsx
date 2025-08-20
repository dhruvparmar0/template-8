'use client'
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';
import { GrLinkNext, GrLinkPrevious } from 'react-icons/gr';

interface CarouselProps {
  images: {
    src: string;
    alt: string;
    sellText: string;
  }[];
  autoPlayInterval?: number;
}

const Carousel: React.FC<CarouselProps> = ({ images, autoPlayInterval = 5000 }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play functionality - wrapped in useCallback to prevent recreation
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [nextSlide, autoPlayInterval]);

  return (
    <div className="relative w-full h-[calc(100vh-120px)] overflow-hidden">
      {/* Main Slider */}
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute w-full h-full transition-all duration-700 transform ${index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
              }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className='object-cover h-full w-full'
            />
            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="text-center px-6 space-y-6">
                <p className="text-lg text-gray-300">{image.sellText}</p>
                <h1 className="text-6xl sm:text-8xl tracking-[-3px] font-medium text-white w-11/12">{image.alt}</h1>
                <button className="mt-6 inline-flex items-center gap-2 border border-gray-600 px-8 py-4 text-white text-base hover:bg-white hover:text-black transition-all duration-300">
                  Shop collection <FiArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons - Hidden on Mobile */}
      <div className="hidden md:block">
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/50 hover:bg-white/75 p-2 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <GrLinkPrevious className='w-5 h-5' />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/50 hover:bg-white/75 p-2 rounded-full transition-all"
          aria-label="Next slide"
        >
          <GrLinkNext className='w-5 h-5' />
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all flex items-center justify-center ${index === currentSlide
                ? 'border-2 border-white bg-transparent' 
                : 'bg-white/30 hover:bg-white/50'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index === currentSlide && (
              <span className="w-1.5 h-1.5 rounded-full bg-white" /> 
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;