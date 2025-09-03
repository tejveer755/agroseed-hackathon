"use client";
import React, { useState } from "react";

// Import your existing and new components
import HeroSection from "@/components/home/HeroSection";
import ProblemSection from "@/components/home/ProblemSection";
import SolutionSection from "@/components/home/SolutionSection";
import MainPlatformInterface from "@/components/demo/MainPlatformInterface";
import TechStackSection from "@/components/home/TechStackSection";
import LanguageSupportSection from "@/components/home/LanguageSupportSection";
import CtaSection from "@/components/home/CtaSection";
import PageFooter from "@/components/home/PageFooter";
import CropDetailModal from "@/components/CropDetailModal";
import Navbar from "@/components/Navbar";

// Data can be kept here or moved to a separate file (e.g., `lib/data.js`)
const crops = [
  { id: 1, name: "Wheat", season: "Rabi", waterReq: "Medium", soilType: "Loamy", yield: "3-4 tons/hectare", duration: "120-150 days", image: "🌾" },
  { id: 2, name: "Rice", season: "Kharif", waterReq: "High", soilType: "Clay", yield: "4-6 tons/hectare", duration: "120-140 days", image: "🌾" },
  { id: 3, name: "Tomato", season: "All Season", waterReq: "Medium", soilType: "Sandy Loam", yield: "20-25 tons/hectare", duration: "90-120 days", image: "🍅" },
  { id: 4, name: "Cotton", season: "Kharif", waterReq: "Low-Medium", soilType: "Black Soil", yield: "1.5-2 tons/hectare", duration: "180-200 days", image: "🌱" },
];
const nurseries = [
  { name: "Green Valley Seeds", distance: "2.3 km", rating: 4.8, phone: "+91 98765 43210" },
  { name: "Agro World", distance: "3.7 km", rating: 4.6, phone: "+91 98765 43211" },
  { name: "Seeds & More", distance: "5.1 km", rating: 4.5, phone: "+91 98765 43212" },
];
const toxicPlants = [
  { name: "Castor Bean", danger: "Highly Toxic", affects: "Humans & Animals", symptoms: "Nausea, vomiting" },
  { name: "Oleander", danger: "Extremely Toxic", affects: "Livestock", symptoms: "Heart problems" },
  { name: "Water Hemlock", danger: "Deadly", affects: "All Animals", symptoms: "Seizures, death" },
];


const Page = () => {

  return (
    <div className="min-h-screen">
      {/* Background Grid */}
      <div
        className="fixed inset-0 z-[-1]"
        style={{
          backgroundImage: `linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)`,
          backgroundSize: "20px 30px",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
        }}
      />
      <Navbar/>

      {/* Assembling the page from components */}
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
    
      
      <TechStackSection />
      <LanguageSupportSection />
      <CtaSection />
      <PageFooter />

    </div>
  );
};

export default Page;