"use client";
import React, { useState } from "react";
import { Search, MapPin, BookOpen, AlertTriangle, Users } from "lucide-react";

// Import Tab Components
import CropSearchTab from "./tabs/CropSearchTab";
import NurseriesTab from "./tabs/NurseriesTab";
import GuidesTab from "./tabs/GuidesTab";
import SafetyTab from "./tabs/SafetyTab";
import ExpertsTab from "./tabs/ExpertsTab";
import data from '@/data/cropMockData'
const MainPlatformInterface = ({ crops, nurseries, toxicPlants, onCropSelect }) => {
  const [activeTab, setActiveTab] = useState("search");

  const tabs = [
    { id: "search", label: "Crop Search", icon: Search, component: CropSearchTab },
    { id: "guides", label: "Growing Guides", icon: BookOpen, component: GuidesTab },
    { id: "nurseries", label: "Find Nurseries", icon: MapPin, component: NurseriesTab },
    // { id: "safety", label: "Plant Safety", icon: AlertTriangle, component: SafetyTab },
    // { id: "experts", label: "Expert Connect", icon: Users, component: ExpertsTab },
  ];

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="container mx-auto px-6 pb-16">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Tab Navigation */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-green-700 shadow-md"
                    : "text-white hover:bg-white/20"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {ActiveComponent && (
            <ActiveComponent
              crops={crops}
              nurseries={nurseries}
              toxicPlants={toxicPlants}
              onCropSelect={onCropSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MainPlatformInterface;
