"use client";
import React from "react";
import { MapPin, Phone, Star } from "lucide-react";

const NurseryCard = ({ nursery }) => (
  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-gray-100">
    <div className="flex justify-between items-start mb-3">
      <h3 className="font-semibold text-lg text-gray-800">{nursery.name}</h3>
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        <span className="text-sm font-medium">{nursery.rating}</span>
      </div>
    </div>
    <div className="flex items-center gap-2 mb-3">
      <MapPin className="w-4 h-4 text-red-500" />
      <span className="text-gray-600">{nursery.distance} away</span>
    </div>
    <div className="flex gap-2">
      <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
        Get Directions
      </button>
      <button className="flex items-center gap-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
        <Phone className="w-4 h-4" />
        Call
      </button>
    </div>
  </div>
);

export default NurseryCard;
