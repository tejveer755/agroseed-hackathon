"use client";
import React from "react";
import { Droplets, Leaf, Calendar, TrendingUp } from "lucide-react";

const CropCard = ({ crop, onClick }) => (
  <div
    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 cursor-pointer transform hover:scale-105 border border-green-100"
    onClick={() => onClick(crop)}
  >
    <div className="flex items-center justify-between mb-4">
      <span className="text-4xl">{crop.image}</span>
      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">{crop.season}</span>
    </div>
    <h3 className="font-bold text-xl text-gray-800 mb-2">{crop.name}</h3>
    <div className="space-y-2 text-sm text-gray-600">
      <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-blue-500" /><span>Water: {crop.waterReq}</span></div>
      <div className="flex items-center gap-2"><Leaf className="w-4 h-4 text-green-500" /><span>Soil: {crop.soilType}</span></div>
      <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-purple-500" /><span>Yield: {crop.yield}</span></div>
      <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-orange-500" /><span>Duration: {crop.duration}</span></div>
    </div>
  </div>
);

export default CropCard;
