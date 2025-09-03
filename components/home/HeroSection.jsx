import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    <div className="flex items-center justify-center px-4 sm:px-8 my-8 mb-16 ">
      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
        
        {/* Left Content */}
        <div className="bg-white/70 backdrop-blur-lg rounded-br-[60px] rounded-tl-[40px] lg:rounded-br-[130px] lg:rounded-tl-3xl w-full lg:max-w-xl py-10 sm:py-14 px-6 sm:px-10 shadow-lg flex-shrink-0">
          <h1 className="text-6xl lg:text-7xl font-bold bg-gradient-to-tr from-green-700 via-teal-600 to-yellow-400 bg-clip-text text-transparent leading-tight text-center lg:text-left">
            Agroseed+
          </h1>
          <p className="text-base sm:text-lg lg:text-2xl mt-6 mb-8 text-green-900 text-center lg:text-left">
            Smarter Seeds. Safer Farming. Stronger Future. A digital platform
            helping{" "}
            <span className="font-semibold">
              farmers choose the right crops, verify seeds, find nurseries
            </span>
            , and get AI-powered guides for safe & sustainable farming.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-amber-300 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-transform hover:scale-105 shadow-lg">
              Start Farming Smart
            </button>
            <button className="bg-green-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-transform hover:scale-105 shadow-lg">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-[55%] flex items-center justify-center">
          <Image
            src="/card-bg.png"
            width={800}
            height={700}
            priority
            alt="Farm background"
            className="object-contain w-full h-auto max-h-[500px] sm:max-h-[600px] lg:max-h-[700px]"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
