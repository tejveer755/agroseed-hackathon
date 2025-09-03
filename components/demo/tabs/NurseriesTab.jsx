"use client";
import React from "react";
import { MapPin } from "lucide-react";
import NurseryCard from "../shared/NurseryCard";

const NurseriesTab = ({ nurseries }) => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Nearby Nurseries</h2>
        <p className="text-gray-600 mb-8">Locate verified seed stores and nurseries in your area</p>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Enter your location..."
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-full focus:border-green-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl h-64 flex items-center justify-center mb-8">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Interactive Map View</p>
          <p className="text-sm text-gray-500">Showing nurseries within 10km radius</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {nurseries.map((nursery, idx) => (
          <NurseryCard key={idx} nursery={nursery} />
        ))}
      </div>
    </div>
  );
};

export default NurseriesTab;
