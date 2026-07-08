import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CarouselImg = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "/collegeimg/Front.jfif",
    "/images/campusPic.avif",
    "/collegeimg/college2.jpeg",
    "/images/students.avif"
  ];

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const isFirstImage = currentIndex === 0;

  useEffect(() => {
    const interval = setInterval(goToNext, 10000);

    return () => clearInterval(interval); 
  }, [currentIndex]);

  return (
    <div className="relative w-full mx-auto">
      <div className="relative h-[260px] sm:h-[360px] md:h-[420px] lg:h-[480px] overflow-hidden">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />

        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${
            isFirstImage ? 'opacity-55' : 'opacity-0'
          }`}
        />

        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-in-out ${
            isFirstImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="text-center text-white px-6 max-w-4xl">
            <p className="sm:text-2xl text-xs font-semibold mb-3 sm:mb-6 uppercase tracking-wider">Welcome to</p>
            <p className="sm:text-4xl text-lg md:text-5xl font-black bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              UNIVERSITY INSTITUTE OF TECHNOLOGY
            </p>
            <p className="sm:text-3xl text-sm md:text-4xl font-extrabold mt-1 sm:mt-3">THOLICODE, NEDUMANGAD</p>
            <p className="sm:text-lg text-[10px] mt-4 sm:mt-6 text-slate-200">
              Join us and be part of a journey that blends knowledge with nature!
            </p>
          </div>
        </div>

        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-950 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-blue-950 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default CarouselImg;
