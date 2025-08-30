import React, { useState } from "react";
import { GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import EducationCards from "./EducationCards";
import { educationData } from "../assets/assets";

const Education = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleCards = 3; // show 3 at a time
  const totalCards = educationData.length;

  // Move left
  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Move right
  const nextSlide = () => {
    if (currentIndex < totalCards - visibleCards) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="max-w-8xl mx-auto py-15 px-6 relative">
      {/* Header (centered) */}
      <div className="flex justify-center items-center space-x-3 mb-6">
        <GraduationCap className="text-cyan-400" size={28} />
        <h3 className="text-3xl font-semibold text-slate-900">Education</h3>
      </div>

      {/* Carousel Wrapper */}
      <div className="relative">
        {/* Left Arrow */}
        {currentIndex > 0 && (
          <button
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-200 z-10"
          >
            <ChevronLeft size={24} className="text-slate-700" />
          </button>
        )}

        {/* Cards Container */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * 35}%)`,
            }}
          >
            {educationData.map((education, index) => (
              <div
                key={index}
                className="w-1/3 flex-shrink-0"
              >
                <EducationCards education={education} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        {currentIndex < totalCards - visibleCards && (
          <button
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-200 z-10"
          >
            <ChevronRight size={24} className="text-slate-700" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Education;
