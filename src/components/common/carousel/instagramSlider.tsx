import React, { useEffect, useRef } from 'react';
import siteSettings from "../../../settings/site_setting_offline.json";
import Image from 'next/image';
import { FaInstagram } from 'react-icons/fa';

function InstagramSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  // Duplicate the images to create an infinite scroll effect
  const extendedPhotos = [
    ...siteSettings?.instagramPhotos,
    ...siteSettings?.instagramPhotos,
    ...siteSettings?.instagramPhotos,
  ];

  useEffect(() => {
    const slider = sliderRef.current;

    const handleScroll = () => {
      if (!slider) return;
      const { scrollLeft, scrollWidth, clientWidth } = slider;

      // When reaching the end, reset to the start of the duplicated set
      if (scrollLeft >= scrollWidth - clientWidth - 1) {
        slider.scrollLeft = scrollWidth / 3 - clientWidth; 
      }
      // When scrolling back to the start, jump to the middle set
      else if (scrollLeft <= 0) {
        slider.scrollLeft = scrollWidth / 3; 
      }
    };

    if (slider) {
      slider.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (slider) {
        slider.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="relative">
    {/* Instagram Logo Badge */}
    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white px-6 py-5 flex items-center rounded-md shadow-md">
      <div className="mr-2">
        <FaInstagram size={24} />
      </div>
      <span className="font-medium">Hongo fashion</span>
    </div>

    {/* Responsive Scrollable Slider */}
    <div
      ref={sliderRef}
      className="overflow-x-auto no-scrollbar"
      style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
    >
      <div className="flex gap-2 px-2">
        {extendedPhotos?.map((photo, index) => (
          <div
            key={`${photo.id}-${index}`} // Unique key for duplicated items
            className="flex-shrink-0"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="relative aspect-square overflow-hidden w-[85vw] sm:w-[250px] md:w-[200px] lg:w-[220px] xl:w-[240px] group scroll-hidden">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={index < siteSettings?.instagramPhotos.length} 
              />
              {/* Hover Overlay with Instagram Logo */}
              <div className="absolute inset-0 bg-black flex items-center justify-center opacity-0 group-hover:opacity-50 transition-opacity duration-300">
                <FaInstagram size={32} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  );
}

export default InstagramSlider;