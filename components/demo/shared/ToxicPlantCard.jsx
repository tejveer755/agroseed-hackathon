"use client";
import React from "react";
import { AlertTriangle } from "lucide-react";

const ToxicPlantCard = ({ plant }) => (
  <div className="bg-red-50 border border-red-200 rounded-lg p-4 hover:shadow-md transition-all duration-300">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
      <div className="flex-1">
        <h3 className="font-semibold text-red-800 mb-1">{plant.name}</h3>
        <div className="space-y-1 text-sm">
          <p><span className="font-medium text-red-700">Danger Level:</span> {plant.danger}</p>
          <p><span className="font-medium text-red-700">Affects:</span> {plant.affects}</p>
          <p><span className="font-medium text-red-700">Symptoms:</span> {plant.symptoms}</p>
        </div>
      </div>
    </div>
  </div>
);

export default ToxicPlantCard;
